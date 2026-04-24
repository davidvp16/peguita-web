import pool from '../config/db';

export const getAllCategories = async () => {
  const result = await pool.query('SELECT * FROM cat_categories ORDER BY name ASC');
  return result.rows;
};

export const getAllPeriods = async () => {
  const result = await pool.query('SELECT * FROM cat_periods ORDER BY id ASC');
  return result.rows;
};

export const getAllRegions = async () => {
  const result = await pool.query('SELECT * FROM cat_regions ORDER BY name ASC');
  return result.rows;
};

export const getCommunesByRegion = async (regionId: number) => {
  const result = await pool.query('SELECT * FROM cat_communes WHERE region_id = $1 ORDER BY name ASC', [regionId]);
  return result.rows;
};

export const getAllCommunes = async () => {
  const result = await pool.query('SELECT * FROM cat_communes ORDER BY name ASC');
  return result.rows;
};

export const getAllPaymentRanges = async () => {
  const result = await pool.query('SELECT * FROM cat_payment_ranges ORDER BY id ASC');
  return result.rows;
};

export const getAllJobStatuses = async () => {
  const result = await pool.query('SELECT * FROM cat_job_statuses ORDER BY id ASC');
  return result.rows;
};

export const getAllUserTypes = async () => {
  const result = await pool.query('SELECT * FROM cat_user_types ORDER BY id ASC');
  return result.rows;
};
