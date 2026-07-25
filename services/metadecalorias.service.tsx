import { DatabaseConnection } from '../database/database-connection'
import { MetaCalorias } from '../models/MetaCalorias.model';

const table = "metaCalorias"

export default class MetaCaloriasService {
    static addData(param: MetaCalorias) {
        return new Promise<number>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`insert into ${table} (meta, created_at) values (?, ?)`);
                const result = statement.executeSync([param.meta, param.created_at]);
                statement.finalizeSync();
                resolve(result.lastInsertRowId);
            } catch (error) {
                console.log('MetaCaloriasService.addData error', error);
                reject(error);
            }
        });
    }

    static deleteById(id: number) {
        return new Promise<number>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`delete from ${table} where id = ?;`);
                const result = statement.executeSync([id]);
                statement.finalizeSync();
                resolve(result.changes);
            } catch (error) {
                console.log('MetaCaloriasService.deleteById error', error);
                reject(error);
            }
        });
    }

    static getByToday() {
        const today = new Date().toISOString().split('T')[0];

        return new Promise<any[]>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`SELECT * FROM ${table} WHERE created_at = ?`);
                const result = statement.executeSync([today]);
                const rows = result.getAllSync();
                statement.finalizeSync();
                resolve(rows);
            } catch (error) {
                console.log('MetaCaloriasService.getByToday error', error);
                reject(error);
            }
        });
    }

    static findById(id: number) {
        return new Promise<any[]>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`select * from ${table} where id=?`);
                const result = statement.executeSync([id]);
                const rows = result.getAllSync();
                statement.finalizeSync();
                resolve(rows);
            } catch (error) {
                console.log('MetaCaloriasService.findById error', error);
                reject(error);
            }
        });
    }

    static findAll() {
        return new Promise<any[]>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`select * from ${table}`);
                const result = statement.executeSync();
                const rows = result.getAllSync();
                statement.finalizeSync();
                resolve(rows);
            } catch (error) {
                console.log('MetaCaloriasService.findAll error', error);
                reject(error);
            }
        });
    }
}
