
import { Peso } from "../models/Peso.model"
import { DatabaseConnection } from '../database/database-connection'

const table = "peso"

export default class PesoService {
    static addData(param: Peso) {
        return new Promise<number>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`insert into ${table} (peso, data) values (?, ?)`);
                const result = statement.executeSync([param.peso, param.data]);
                statement.finalizeSync();
                resolve(result.lastInsertRowId);
            } catch (error) {
                console.log('PesoService.addData error', error);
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
                console.log('PesoService.deleteById error', error);
                reject(error);
            }
        });
    }

    static updateById(param: Peso) {
        return new Promise<number>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`update ${table} set peso = ? where id = ?;`);
                const result = statement.executeSync([param.peso, param.id]);
                statement.finalizeSync();
                resolve(result.changes);
            } catch (error) {
                console.log('PesoService.updateById error', error);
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
                console.log('PesoService.findById error', error);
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
                console.log('PesoService.findAll error', error);
                reject(error);
            }
        });
    }
}