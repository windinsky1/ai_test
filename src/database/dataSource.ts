import { DataSource } from 'typeorm';
import { config } from '../config';
import { User } from '../entities/User';
import { Post } from '../entities/Post';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: config.db.host,
  port: config.db.port,
  username: config.db.user,
  password: config.db.password,
  database: config.db.database,
  synchronize: config.db.synchronize,
  logging: config.env === 'development',
  entities: [User, Post],
  migrations: ['src/database/migrations/**/*{.ts,.js}'],
  subscribers: ['src/database/subscribers/**/*{.ts,.js}'],
});

export const initializeDatabase = async (): Promise<void> => {
  try {
    console.log('📝 DB_PASSWORD from env:', process.env.DB_PASSWORD);
    console.log('📝 DB config:', JSON.stringify(config.db, null, 2));
    await AppDataSource.initialize();
    console.log('✅ Database connection established');
  } catch (error) {
    console.error('❌ Database connection error:', error);
    process.exit(1);
  }
};

