import { ApiService } from '../../../shared/infrastructure/ApiService';

export interface MedicalHistoryRecord {
  id?: string;
  fecha: string;
  creadoPor: string;
  personalSalud: string;
  regIdoneidad: string;
  historiaEnfermedad: string;
  editadoPor?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMedicalHistoryDto {
  historiaEnfermedad: string;
  personalSalud: string;
  regIdoneidad: string;
}

export interface UpdateMedicalHistoryDto {
  historiaEnfermedad?: string;
  personalSalud?: string;
  regIdoneidad?: string;
}

export class MedicalHistoryService extends ApiService {
  private readonly endpoint = '/medical-history';

  async getAll(): Promise<MedicalHistoryRecord[]> {
    try {
      return await this.http.get<MedicalHistoryRecord[]>(this.endpoint);
    } catch (error) {
      console.error('Error fetching medical history:', error);
      // Fallback a localStorage si el backend no está disponible
      return this.getFromLocalStorage();
    }
  }

  async getById(id: string): Promise<MedicalHistoryRecord> {
    try {
      return await this.http.get<MedicalHistoryRecord>(`${this.endpoint}/${id}`);
    } catch (error) {
      console.error('Error fetching medical history record:', error);
      throw error;
    }
  }

  async create(data: CreateMedicalHistoryDto): Promise<MedicalHistoryRecord> {
    try {
      const record = await this.http.post<MedicalHistoryRecord>(this.endpoint, data);
      // Sincronizar con localStorage
      this.syncToLocalStorage(record, 'create');
      return record;
    } catch (error) {
      console.error('Error creating medical history:', error);
      // Fallback a localStorage si el backend no está disponible
      return this.createInLocalStorage(data);
    }
  }

  async update(id: string, data: UpdateMedicalHistoryDto): Promise<MedicalHistoryRecord> {
    try {
      const record = await this.http.put<MedicalHistoryRecord>(`${this.endpoint}/${id}`, data);
      // Sincronizar con localStorage
      this.syncToLocalStorage(record, 'update');
      return record;
    } catch (error) {
      console.error('Error updating medical history:', error);
      // Fallback a localStorage si el backend no está disponible
      return this.updateInLocalStorage(id, data);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.http.delete(`${this.endpoint}/${id}`);
      // Sincronizar con localStorage
      this.deleteFromLocalStorage(id);
    } catch (error) {
      console.error('Error deleting medical history:', error);
      // Fallback a localStorage si el backend no está disponible
      this.deleteFromLocalStorage(id);
    }
  }

  // Métodos de localStorage como fallback
  private getFromLocalStorage(): MedicalHistoryRecord[] {
    const stored = localStorage.getItem('historiaEnfermedadRecords');
    return stored ? JSON.parse(stored) : [];
  }

  private createInLocalStorage(data: CreateMedicalHistoryDto): MedicalHistoryRecord {
    const records = this.getFromLocalStorage();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    const newRecord: MedicalHistoryRecord = {
      id: `record-${Date.now()}`,
      fecha: new Date().toISOString(),
      creadoPor: user.name || 'Dr. Juan Pérez González',
      personalSalud: data.personalSalud,
      regIdoneidad: data.regIdoneidad,
      historiaEnfermedad: data.historiaEnfermedad,
    };
    
    records.push(newRecord);
    localStorage.setItem('historiaEnfermedadRecords', JSON.stringify(records));
    return newRecord;
  }

  private updateInLocalStorage(id: string, data: UpdateMedicalHistoryDto): MedicalHistoryRecord {
    const records = this.getFromLocalStorage();
    const index = records.findIndex(r => r.id === id);
    
    if (index === -1) {
      throw new Error('Record not found');
    }
    
    records[index] = {
      ...records[index],
      ...data,
      fecha: new Date().toISOString(),
      editadoPor: true,
    };
    
    localStorage.setItem('historiaEnfermedadRecords', JSON.stringify(records));
    return records[index];
  }

  private deleteFromLocalStorage(id: string): void {
    const records = this.getFromLocalStorage();
    const filtered = records.filter(r => r.id !== id);
    localStorage.setItem('historiaEnfermedadRecords', JSON.stringify(filtered));
  }

  private syncToLocalStorage(record: MedicalHistoryRecord, operation: 'create' | 'update'): void {
    const records = this.getFromLocalStorage();
    
    if (operation === 'create') {
      records.push(record);
    } else {
      const index = records.findIndex(r => r.id === record.id);
      if (index !== -1) {
        records[index] = record;
      }
    }
    
    localStorage.setItem('historiaEnfermedadRecords', JSON.stringify(records));
  }
}

export const medicalHistoryService = new MedicalHistoryService();
