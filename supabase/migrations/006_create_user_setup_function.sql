-- Function to create user profile with security definer (bypasses RLS)
CREATE OR REPLACE FUNCTION create_user_profile_and_categories(
  user_id UUID,
  user_email TEXT
)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  -- Insert user profile (bypasses RLS due to SECURITY DEFINER)
  INSERT INTO public.cash_flow_users (id, email, full_name, created_at, updated_at)
  VALUES (
    user_id,
    user_email,
    user_email,
    NOW(),
    NOW()
  );

  -- Create default categories
  PERFORM create_default_categories_for_user(user_id);

  -- Return success result
  result := json_build_object(
    'success', true,
    'message', 'User profile and categories created successfully',
    'user_id', user_id
  );

  RETURN result;

EXCEPTION WHEN OTHERS THEN
  -- Return error result
  result := json_build_object(
    'success', false,
    'error', SQLERRM,
    'user_id', user_id
  );

  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;