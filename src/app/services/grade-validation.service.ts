import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GradeValidationService {
  private baseUrl = '/api/grades-validation';

  constructor(private http: HttpClient) {}

  /**
   * Récupérer les notes en attente de validation pédagogique
   */
  getPedagogicalValidationPending(semesterId?: string, levelId?: string): Observable<any> {
    let url = `${this.baseUrl}/pedagogical-pending`;
    const params: any = {};

    if (semesterId) params['semester_id'] = semesterId;
    if (levelId) params['level_id'] = levelId;

    return this.http.get(url, { params });
  }

  /**
   * Récupérer les notes en attente de validation administrative
   */
  getAdministrativeValidationPending(semesterId?: string, programId?: string): Observable<any> {
    let url = `${this.baseUrl}/administrative-pending`;
    const params: any = {};

    if (semesterId) params['semester_id'] = semesterId;
    if (programId) params['program_id'] = programId;

    return this.http.get(url, { params });
  }

  /**
   * Valider une note au niveau pédagogique
   */
  validatePedagogical(gradeAuditId: string, approve: boolean, comment?: string): Observable<any> {
    const url = `${this.baseUrl}/validate-pedagogical`;
    const body = {
      grade_audit_id: gradeAuditId,
      approve: approve,
      comment: comment || null
    };

    return this.http.post(url, body);
  }

  /**
   * Valider une note au niveau administratif
   */
  validateAdministrative(gradeAuditId: string, approve: boolean, comment?: string): Observable<any> {
    const url = `${this.baseUrl}/validate-administrative`;
    const body = {
      grade_audit_id: gradeAuditId,
      approve: approve,
      comment: comment || null
    };

    return this.http.post(url, body);
  }

  /**
   * Obtenir le statut de validation d'une note
   */
  getValidationStatus(gradeId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${gradeId}/status`);
  }
}
