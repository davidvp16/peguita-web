import pool from '../config/db';

export interface JobCreateData {
  title: string;
  description: string;
  category_id: number;
  commune_id: number;
  period_id: number;
  payment_range_id: number;
  payment_value: number;
  poster_id: string;
}

export const findAllAvailable = async (limit: number, offset: number) => {
  const query = `
    SELECT j.id, 
           j.title, 
           j.description, 
           c.name as "category", 
           re.name as "city",
           co.name as "commune", 
           p.name as "period", 
           pr.label as "paymentRange", 
           j.payment_value::float as "paymentValue",
           j.posted_at as "postedAt",
           u.name as "posterName",
           j.poster_id as "posterId",
           j.taker_id as "takerId",
           s.name as "status"
    FROM jobs j
    LEFT JOIN cat_categories c ON j.category_id = c.id
    LEFT JOIN cat_communes co ON j.commune_id = co.id
    LEFT JOIN cat_regions re ON co.region_id = re.id
    LEFT JOIN cat_periods p ON j.period_id = p.id
    LEFT JOIN cat_payment_ranges pr ON j.payment_range_id = pr.id
    LEFT JOIN cat_job_statuses s ON j.status_id = s.id
    LEFT JOIN users u ON j.poster_id = u.id
    WHERE s.name = 'open' OR s.name IS NULL
    ORDER BY j.posted_at DESC
    LIMIT $1 OFFSET $2
  `;
  const result = await pool.query(query, [limit, offset]);
  return result.rows;
};

export const countAvailable = async () => {
  const query = "SELECT COUNT(*) FROM jobs j LEFT JOIN cat_job_statuses s ON j.status_id = s.id WHERE s.name = 'open' OR s.name IS NULL";
  const result = await pool.query(query);
  return parseInt(result.rows[0].count);
};

export const findByPosterId = async (userId: string) => {
  const query = `
    SELECT j.id, 
           j.title, 
           j.description, 
           c.name as "category", 
           re.name as "city",
           co.name as "commune", 
           p.name as "period", 
           pr.label as "paymentRange", 
           j.payment_value::float as "paymentValue",
           j.posted_at as "postedAt",
           s.name as "status"
    FROM jobs j
    LEFT JOIN cat_categories c ON j.category_id = c.id
    LEFT JOIN cat_communes co ON j.commune_id = co.id
    LEFT JOIN cat_regions re ON co.region_id = re.id
    LEFT JOIN cat_periods p ON j.period_id = p.id
    LEFT JOIN cat_payment_ranges pr ON j.payment_range_id = pr.id
    LEFT JOIN cat_job_statuses s ON j.status_id = s.id
    WHERE j.poster_id = $1
    ORDER BY j.posted_at DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

export const findById = async (id: string) => {
  const query = `
    SELECT j.id, 
           j.title, 
           j.description, 
           c.name as "category", 
           re.name as "city",
           co.name as "commune", 
           p.name as "period", 
           pr.label as "paymentRange", 
           j.payment_value::float as "paymentValue",
           j.posted_at as "postedAt",
           u.name as "posterName",
           u.avatar as "posterAvatar",
           j.poster_id as "posterId",
           j.taker_id as "takerId",
           s.name as "status"
    FROM jobs j
    LEFT JOIN cat_categories c ON j.category_id = c.id
    LEFT JOIN cat_communes co ON j.commune_id = co.id
    LEFT JOIN cat_regions re ON co.region_id = re.id
    LEFT JOIN cat_periods p ON j.period_id = p.id
    LEFT JOIN cat_payment_ranges pr ON j.payment_range_id = pr.id
    LEFT JOIN cat_job_statuses s ON j.status_id = s.id
    LEFT JOIN users u ON j.poster_id = u.id
    WHERE j.id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

export const create = async (data: JobCreateData) => {
  const {
    title, description, category_id, commune_id, 
    period_id, payment_range_id, payment_value, poster_id
  } = data;

  const query = `
    INSERT INTO jobs (
      title, description, category_id, commune_id, 
      period_id, payment_range_id, payment_value, poster_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id, title, description, posted_at as "postedAt"
  `;
  const result = await pool.query(query, [
    title, description, category_id, commune_id,
    period_id, payment_range_id, payment_value, poster_id
  ]);
  return result.rows[0];
};

export const updateStatus = async (id: string, statusName: string) => {
  // First get the status ID
  const statusQuery = "SELECT id FROM cat_job_statuses WHERE name = $1";
  const statusResult = await pool.query(statusQuery, [statusName]);
  
  if (statusResult.rows.length === 0) {
    throw new Error(`Status '${statusName}' not found`);
  }
  
  const statusId = statusResult.rows[0].id;

  const query = `
    UPDATE jobs
    SET status_id = $1
    WHERE id = $2
    RETURNING id, status_id, (SELECT name FROM cat_job_statuses WHERE id = $1) as "status"
  `;
  const result = await pool.query(query, [statusId, id]);
  return result.rows[0] || null;
};

export const update = async (id: string, data: any) => {
  const fields = Object.keys(data);
  const values = Object.values(data);
  
  if (fields.length === 0) return null;

  const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  const query = `UPDATE jobs SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`;
  
  const result = await pool.query(query, [...values, id]);
  return result.rows[0] || null;
};

export const deleteById = async (id: string) => {
  const result = await pool.query('DELETE FROM jobs WHERE id = $1', [id]);
  return result.rowCount ? result.rowCount > 0 : false;
};
