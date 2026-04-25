import pool from '../config/db';

export interface UserCreateData {
  email: string;
  name: string;
  user_type_id?: number;
  avatar?: string;
  bio?: string;
  commune_id?: number;
  region_id?: number;
}

export interface UserUpdateData {
  name?: string;
  user_type_id?: number;
  avatar?: string;
  bio?: string;
  commune_id?: number;
  region_id?: number;
}

export const create = async (data: UserCreateData) => {
  const { email, name, user_type_id, avatar, bio, commune_id, region_id } = data;
  const query = `
    INSERT INTO users (email, name, user_type_id, avatar, bio, commune_id, region_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id, email, name, avatar, bio, joined_at as "joinedAt"
  `;
  const result = await pool.query(query, [email, name, user_type_id, avatar, bio, commune_id, region_id]);
  return result.rows[0];
};

export const update = async (id: string, data: UserUpdateData) => {
  const fields = Object.keys(data);
  const values = Object.values(data);
  
  if (fields.length === 0) return null;

  const setClause = fields.map((field, index) => `"${field}" = $${index + 1}`).join(', ');
  const query = `UPDATE users SET ${setClause} WHERE id = $${fields.length + 1} RETURNING id, email, name, avatar, bio, joined_at as "joinedAt"`;
  
  const result = await pool.query(query, [...values, id]);
  return result.rows[0] || null;
};

export const findById = async (id: string) => {
  const query = `
    SELECT u.id, u.email, u.name, u.avatar, u.bio, 
           u.joined_at as "joinedAt",
           ut.name as "type",
           co.name as "communeName",
           re.name as "regionName"
    FROM users u
    LEFT JOIN cat_user_types ut ON u.user_type_id = ut.id
    LEFT JOIN cat_communes co ON u.commune_id = co.id
    LEFT JOIN cat_regions re ON u.region_id = re.id
    WHERE u.id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

export const findByEmail = async (email: string) => {
  const query = `
    SELECT u.id, u.email, u.name, u.avatar, u.bio, 
           u.joined_at as "joinedAt",
           ut.name as "type"
    FROM users u
    LEFT JOIN cat_user_types ut ON u.user_type_id = ut.id
    WHERE u.email = $1
  `;
  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
};


