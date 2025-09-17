-- Function to create default categories for new users
CREATE OR REPLACE FUNCTION create_default_categories(user_id UUID)
RETURNS VOID AS $$
BEGIN
  -- Default income categories
  INSERT INTO cash_flow_categories (user_id, name, description, color, icon, type, is_default) VALUES
    (user_id, '급여', '월급, 보너스 등 직장 수입', '#10B981', 'briefcase', 'income', true),
    (user_id, '사업소득', '사업 관련 수입', '#059669', 'trending-up', 'income', true),
    (user_id, '투자수익', '주식, 펀드, 배당 등', '#047857', 'bar-chart', 'income', true),
    (user_id, '기타수입', '선물, 환급 등 기타 수입', '#065F46', 'gift', 'income', true);

  -- Default expense categories
  INSERT INTO cash_flow_categories (user_id, name, description, color, icon, type, is_default) VALUES
    (user_id, '식비', '식료품, 외식비', '#EF4444', 'utensils', 'expense', true),
    (user_id, '교통비', '대중교통, 주유비, 주차비', '#F97316', 'car', 'expense', true),
    (user_id, '주거비', '월세, 관리비, 수도/전기/가스비', '#8B5CF6', 'home', 'expense', true),
    (user_id, '의료비', '병원비, 약값, 건강보험', '#EC4899', 'heart', 'expense', true),
    (user_id, '교육비', '학비, 도서비, 강의비', '#3B82F6', 'book-open', 'expense', true),
    (user_id, '쇼핑', '의류, 생활용품, 온라인쇼핑', '#06B6D4', 'shopping-bag', 'expense', true),
    (user_id, '문화생활', '영화, 공연, 여행, 취미', '#84CC16', 'camera', 'expense', true),
    (user_id, '통신비', '휴대폰, 인터넷, 구독서비스', '#6366F1', 'smartphone', 'expense', true),
    (user_id, '금융', '대출이자, 카드수수료, 보험료', '#DC2626', 'credit-card', 'expense', true),
    (user_id, '기타지출', '기타 지출', '#6B7280', 'more-horizontal', 'expense', true);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert user profile
  INSERT INTO cash_flow_users (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');

  -- Create default categories
  PERFORM create_default_categories(NEW.id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user profile and categories
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();