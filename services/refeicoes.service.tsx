import { Refeicoes } from '../models/Refeicoes.model'
import { DatabaseConnection } from '../database/database-connection'

export default class RefeicoesService {
    static addData(param: Refeicoes) {
        return new Promise<number>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`insert into refeicoes (nome, calorias, created_at, tipo) values (?, ?, ?, ?)`);
                const result = statement.executeSync([param.nome, param.calorias, param.created_at, param.tipo]);
                statement.finalizeSync();
                resolve(result.lastInsertRowId);
            } catch (error) {
                console.log('RefeicoesService.addData error', error);
                reject(error);
            }
        });
    }

    static deleteById(id: number) {
        return new Promise<number>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`delete from refeicoes where id = ?;`);
                const result = statement.executeSync([id]);
                statement.finalizeSync();
                resolve(result.changes);
            } catch (error) {
                console.log('RefeicoesService.deleteById error', error);
                reject(error);
            }
        });
    }

    static findAll() {
        return new Promise<any[]>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`select * from refeicoes`);
                const result = statement.executeSync();
                const rows = result.getAllSync();
                statement.finalizeSync();
                resolve(rows);
            } catch (error) {
                console.log('RefeicoesService.findAll error', error);
                reject(error);
            }
        });
    }

    static findById(id: number) {
        return new Promise<any[]>((resolve, reject) => {
            try {
                const db = DatabaseConnection.getConnection();
                const statement = db.prepareSync(`select * from refeicoes where id=?`);
                const result = statement.executeSync([id]);
                const rows = result.getAllSync();
                statement.finalizeSync();
                resolve(rows);
            } catch (error) {
                console.log('RefeicoesService.findById error', error);
                reject(error);
            }
        });
    }
}