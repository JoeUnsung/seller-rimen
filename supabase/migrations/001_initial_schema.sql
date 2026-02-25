-- 진단 세션 신청 테이블 (입구 상품)
CREATE TABLE diagnostic_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT,
  position TEXT,
  goal TEXT,
  concern TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 코칭 프로그램 신청 테이블
CREATE TABLE coaching_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  company TEXT,
  position TEXT,
  goal TEXT,
  budget TEXT,
  referral TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 인덱스
CREATE INDEX idx_diagnostic_sessions_status ON diagnostic_sessions (status);
CREATE INDEX idx_diagnostic_sessions_created_at ON diagnostic_sessions (created_at);
CREATE INDEX idx_coaching_applications_status ON coaching_applications (status);
CREATE INDEX idx_coaching_applications_created_at ON coaching_applications (created_at);

-- RLS 활성화
ALTER TABLE diagnostic_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE coaching_applications ENABLE ROW LEVEL SECURITY;

-- 익명 사용자(방문자)는 INSERT만 가능
CREATE POLICY "Allow anonymous insert on diagnostic_sessions"
  ON diagnostic_sessions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous insert on coaching_applications"
  ON coaching_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 인증된 사용자(관리자)는 SELECT 가능
CREATE POLICY "Allow authenticated select on diagnostic_sessions"
  ON diagnostic_sessions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated select on coaching_applications"
  ON coaching_applications
  FOR SELECT
  TO authenticated
  USING (true);

-- 인증된 사용자(관리자)는 UPDATE 가능
CREATE POLICY "Allow authenticated update on diagnostic_sessions"
  ON diagnostic_sessions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on coaching_applications"
  ON coaching_applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 인증된 사용자(관리자)는 DELETE 가능
CREATE POLICY "Allow authenticated delete on diagnostic_sessions"
  ON diagnostic_sessions
  FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated delete on coaching_applications"
  ON coaching_applications
  FOR DELETE
  TO authenticated
  USING (true);
