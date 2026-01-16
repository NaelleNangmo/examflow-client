import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DateUtils } from '../utils/date.utils';
import { Transcript, SemesterResult } from '../models/result.model';
import { Grade } from '../models/grade.model';

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  constructor() {}

  generateTranscript(transcript: Transcript, grades: Grade[]): void {
    const doc = new jsPDF();
    
    // En-tête
    doc.setFontSize(20);
    doc.text('INSTITUT UNIVERSITAIRE DE LA CÔTE', 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.text('RELEVÉ DE NOTES', 105, 30, { align: 'center' });
    
    // Informations étudiant
    doc.setFontSize(12);
    doc.text(`Étudiant: ${transcript.studentName}`, 20, 50);
    doc.text(`Matricule: ${transcript.studentMatricule}`, 20, 57);
    doc.text(`Type: ${transcript.transcriptType}`, 20, 64);
    doc.text(`Date d'émission: ${DateUtils.format(transcript.issueDate)}`, 20, 71);
    
    // Tableau des notes
    const tableData = grades.map(grade => [
      grade.courseUnitCode,
      grade.courseUnitName,
      grade.gradeCC?.toString() || '-',
      grade.gradeExam?.toString() || '-',
      grade.gradeFinal?.toString() || '-',
      grade.status
    ]);

    autoTable(doc, {
      head: [['Code UE', 'Unité d\'Enseignement', 'CC', 'Examen', 'Finale', 'Statut']],
      body: tableData,
      startY: 80,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 64, 175] }
    });

    // Pied de page
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.text(
        `Page ${i} sur ${pageCount} - ${DateUtils.format(new Date())}`,
        105,
        doc.internal.pageSize.height - 10,
        { align: 'center' }
      );
    }

    // Télécharger
    doc.save(`releve-${transcript.studentMatricule}-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.pdf`);
  }

  generateSemesterResult(result: SemesterResult, grades: Grade[]): void {
    const doc = new jsPDF();
    
    // En-tête
    doc.setFontSize(20);
    doc.text('INSTITUT UNIVERSITAIRE DE LA CÔTE', 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.text('RÉSULTAT SEMESTRIEL', 105, 30, { align: 'center' });
    
    // Informations
    doc.setFontSize(12);
    doc.text(`Étudiant: ${result.studentName}`, 20, 50);
    doc.text(`Matricule: ${result.studentMatricule}`, 20, 57);
    doc.text(`Semestre: ${result.semesterCode}`, 20, 64);
    doc.text(`Programme: ${result.programName}`, 20, 71);
    doc.text(`Niveau: ${result.levelCode}`, 20, 78);
    
    // Résultats
    doc.setFontSize(14);
    doc.text(`Moyenne Générale: ${result.gpa.toFixed(2)}/20`, 20, 90);
    doc.text(`Crédits: ${result.totalCreditsAcquired}/${result.totalCreditsEnrolled}`, 20, 97);
    doc.text(`Classement: ${result.rank}/${result.totalStudents}`, 20, 104);
    doc.text(`Décision: ${result.decision}`, 20, 111);
    if (result.mention) {
      doc.text(`Mention: ${result.mention}`, 20, 118);
    }
    
    // Tableau des notes
    const tableData = grades.map(grade => [
      grade.courseUnitCode,
      grade.courseUnitName,
      grade.gradeCC?.toString() || '-',
      grade.gradeExam?.toString() || '-',
      grade.gradeFinal?.toString() || '-'
    ]);

    autoTable(doc, {
      head: [['Code UE', 'Unité d\'Enseignement', 'CC', 'Examen', 'Finale']],
      body: tableData,
      startY: 130,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 64, 175] }
    });

    // Télécharger
    doc.save(`resultat-${result.studentMatricule}-${result.semesterCode}.pdf`);
  }

  generateGradesReport(grades: Grade[], title: string = 'Rapport des Notes'): void {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('INSTITUT UNIVERSITAIRE DE LA CÔTE', 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.text(title, 105, 30, { align: 'center' });
    
    const tableData = grades.map(grade => [
      grade.studentMatricule,
      grade.studentName,
      grade.courseUnitCode,
      grade.courseUnitName,
      grade.gradeCC?.toString() || '-',
      grade.gradeExam?.toString() || '-',
      grade.gradeFinal?.toString() || '-',
      grade.status
    ]);

    autoTable(doc, {
      head: [['Matricule', 'Étudiant', 'Code UE', 'UE', 'CC', 'Examen', 'Finale', 'Statut']],
      body: tableData,
      startY: 50,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [30, 64, 175] }
    });

    doc.save(`rapport-notes-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.pdf`);
  }
}

