import{createPool} from 'mysql2/promise';

export const conn = createPool({
    host: 'localhost',
    user: 'root',
    password: '12345678',
    database: 'companydb'
})