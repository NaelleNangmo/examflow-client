import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { Grade } from '../models/grade.model';
import { Student } from '../models/student.model';
import { DateUtils } from '../utils/date.utils';

@Injectable({
  providedIn: 'root'
})
export class ExcelService {
  constructor() {}

  exportGradesToExcel(grades: Grade[], filename: string = 'notes'): void {
    const data = grades.map(grade => ({
      'Matricule': grade.studentMatricule,
      'Nom Complet': grade.studentName,
      'Code UE': grade.courseUnitCode,
      'Unité d\'Enseignement': grade.courseUnitName,
      'Note CC': grade.gradeCC || '',
      'Note Examen': grade.gradeExam || '',
      'Note Finale': grade.gradeFinal || '',
      'Statut': grade.status,
      'Absent': grade.isAbsent ? 'Oui' : 'Non',
      'Date de saisie': DateUtils.format(grade.enteredAt)
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Notes');

    // Ajuster la largeur des colonnes
    const colWidths = [
      { wch: 12 }, // Matricule
      { wch: 25 }, // Nom
      { wch: 10 }, // Code UE
      { wch: 35 }, // UE
      { wch: 8 },  // CC
      { wch: 10 }, // Examen
      { wch: 10 }, // Finale
      { wch: 12 }, // Statut
      { wch: 8 },  // Absent
      { wch: 15 }  // Date
    ];
    worksheet['!cols'] = colWidths;

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, `${filename}-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.xlsx`);
  }

  exportStudentsToExcel(students: Student[], filename: string = 'etudiants'): void {
    const data = students.map(student => ({
      'Matricule': student.matricule,
      'Nom': student.lastName,
      'Prénom': student.firstName,
      'Email': student.email,
      'Programme': student.programName,
      'Niveau': student.levelCode,
      'Promotion': student.promotion,
      'Statut': student.studentStatus,
      'Régime': student.regime
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Étudiants');

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, `${filename}-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.xlsx`);
  }

  importGradesFromExcel(file: File): Promise<Partial<Grade>[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e: any) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet);

          const grades: Partial<Grade>[] = jsonData.map((row: any) => ({
            studentMatricule: row['Matricule'] || row['matricule'],
            courseUnitCode: row['Code UE'] || row['code_ue'],
            gradeCC: row['Note CC'] || row['note_cc'] ? parseFloat(row['Note CC'] || row['note_cc']) : undefined,
            gradeExam: row['Note Examen'] || row['note_examen'] ? parseFloat(row['Note Examen'] || row['note_examen']) : undefined,
            isAbsent: row['Absent'] === 'Oui' || row['absent'] === true
          }));

          resolve(grades);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => reject(new Error('Erreur lors de la lecture du fichier'));
      reader.readAsArrayBuffer(file);
    });
  }

  downloadGradesTemplate(): void {
    const template = [
      {
        'Matricule': 'IUC2024001',
        'Code UE': 'INF201',
        'Note CC': 14,
        'Note Examen': 16,
        'Absent': 'Non'
      }
    ];

    const worksheet = XLSX.utils.json_to_sheet(template);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Template');

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, 'template-import-notes.xlsx');
  }
}

