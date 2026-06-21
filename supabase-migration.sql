-- 组织诊断工具 — 数据库建表（复制到 Supabase SQL Editor 执行）

CREATE TABLE IF NOT EXISTS diagnoses (
  id            VARCHAR(50) PRIMARY KEY,
  org_name      VARCHAR(200) NOT NULL,
  diagnosis_date DATE NOT NULL,
  template_id   VARCHAR(50) NOT NULL,
  template_name VARCHAR(100) NOT NULL,
  owner         VARCHAR(100) NOT NULL,
  participants  JSONB NOT NULL DEFAULT '[]',
  status        VARCHAR(20) NOT NULL DEFAULT 'draft',
  conclusion    TEXT NOT NULL DEFAULT '',
  key_issues    JSONB NOT NULL DEFAULT '[]',
  recommendations JSONB NOT NULL DEFAULT '[]',
  is_deleted    BOOLEAN NOT NULL DEFAULT false,
  _created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _created_by   VARCHAR(255),
  _updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _updated_by   VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS dimension_scores (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diagnosis_id   VARCHAR(50) NOT NULL REFERENCES diagnoses(id) ON DELETE CASCADE,
  dimension_name VARCHAR(200) NOT NULL,
  score          INTEGER NOT NULL DEFAULT 0,
  description    TEXT NOT NULL DEFAULT '',
  evidence       TEXT NOT NULL DEFAULT '',
  sort_order     INTEGER NOT NULL DEFAULT 0,
  _created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _created_by    VARCHAR(255),
  _updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _updated_by    VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS action_plans (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diagnosis_id  VARCHAR(50) NOT NULL REFERENCES diagnoses(id) ON DELETE CASCADE,
  action        TEXT NOT NULL,
  owner         VARCHAR(100) NOT NULL,
  deadline      DATE,
  progress      VARCHAR(20) NOT NULL DEFAULT 'not_started',
  _created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _created_by   VARCHAR(255),
  _updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _updated_by   VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS templates (
  id            VARCHAR(50) PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  description   TEXT NOT NULL DEFAULT '',
  is_builtin    BOOLEAN NOT NULL DEFAULT false,
  dimensions    JSONB NOT NULL DEFAULT '[]',
  usage_count   INTEGER NOT NULL DEFAULT 0,
  _created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _created_by   VARCHAR(255),
  _updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  _updated_by   VARCHAR(255)
);
