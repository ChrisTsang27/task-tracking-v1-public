-- Insert sample users (these will be created when users sign up through auth)
-- The trigger will automatically create entries in public.users

-- Insert sample tasks
INSERT INTO public.tasks (id, title, description, status, priority, due_date, created_by) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Setup project infrastructure', 'Initialize the project with Next.js, TypeScript, and Supabase', 'done', 'high', '2024-01-15 10:00:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Design user interface', 'Create wireframes and mockups for the main dashboard', 'in_progress', 'medium', '2024-01-20 15:30:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Implement authentication', 'Set up user registration and login functionality', 'todo', 'high', '2024-01-25 09:00:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Create task management system', 'Build kanban board with drag and drop functionality', 'todo', 'medium', '2024-02-01 12:00:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440005', 'Develop email composer', 'Build rich text email editor with templates', 'todo', 'low', '2024-02-10 14:00:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440006', 'Write documentation', 'Create user guide and API documentation', 'todo', 'low', '2024-02-15 16:00:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440007', 'Performance optimization', 'Optimize application performance and loading times', 'review', 'medium', '2024-01-30 11:00:00+00', '550e8400-e29b-41d4-a716-446655440000'),
  ('550e8400-e29b-41d4-a716-446655440008', 'Security audit', 'Conduct security review and implement best practices', 'todo', 'urgent', '2024-01-28 08:00:00+00', '550e8400-e29b-41d4-a716-446655440000');

-- Insert sample announcements
INSERT INTO public.announcements (id, title, content, type, created_by) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Welcome to TaskFlow!', 'We are excited to launch our new task management platform. Please explore the features and provide feedback.', 'success', '550e8400-e29b-41d4-a716-446655440000'),
  ('660e8400-e29b-41d4-a716-446655440002', 'System Maintenance Scheduled', 'We will be performing system maintenance on Sunday from 2 AM to 4 AM EST. The platform may be temporarily unavailable.', 'warning', '550e8400-e29b-41d4-a716-446655440000'),
  ('660e8400-e29b-41d4-a716-446655440003', 'New Feature: Email Templates', 'You can now use pre-built email templates in the email composer. Check out the templates section!', 'info', '550e8400-e29b-41d4-a716-446655440000'),
  ('660e8400-e29b-41d4-a716-446655440004', 'Security Update Required', 'Please update your passwords to meet our new security requirements. Passwords must be at least 12 characters long.', 'error', '550e8400-e29b-41d4-a716-446655440000');

-- Insert sample comments
INSERT INTO public.comments (id, content, task_id, user_id) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', 'Great progress on the infrastructure setup! The Next.js configuration looks solid.', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000'),
  ('770e8400-e29b-41d4-a716-446655440002', 'I have some ideas for the UI design. Let me know when you want to discuss them.', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000'),
  ('770e8400-e29b-41d4-a716-446655440003', 'Should we use OAuth providers like Google and GitHub for authentication?', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000'),
  ('770e8400-e29b-41d4-a716-446655440004', 'The drag and drop library react-beautiful-dnd might be good for the kanban board.', '550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000'),
  ('770e8400-e29b-41d4-a716-446655440005', 'We need to ensure the security audit covers both frontend and backend vulnerabilities.', '550e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440000');

-- Insert sample email drafts
INSERT INTO public.email_drafts (id, subject, content, recipients, created_by) VALUES
  ('880e8400-e29b-41d4-a716-446655440001', 'Weekly Team Update', '<h2>Weekly Progress Report</h2><p>Here is our progress for this week:</p><ul><li>Completed infrastructure setup</li><li>Started UI design phase</li><li>Planning authentication implementation</li></ul><p>Next week we will focus on completing the authentication system.</p>', '[{"email": "team@taskflow.com", "name": "Team"}]', '550e8400-e29b-41d4-a716-446655440000'),
  ('880e8400-e29b-41d4-a716-446655440002', 'Project Milestone Achieved', '<h2>Congratulations Team!</h2><p>We have successfully completed our first major milestone. The project infrastructure is now fully set up and ready for development.</p><p>Great work everyone!</p>', '[{"email": "stakeholders@company.com", "name": "Stakeholders"}]', '550e8400-e29b-41d4-a716-446655440000'),
  ('880e8400-e29b-41d4-a716-446655440003', 'Security Review Request', '<h2>Security Audit Request</h2><p>We need to schedule a comprehensive security review for our TaskFlow application.</p><p>Please let me know your availability for the next two weeks.</p><p>Areas to focus on:</p><ul><li>Authentication and authorization</li><li>Data encryption</li><li>API security</li><li>Frontend security</li></ul>', '[{"email": "security@company.com", "name": "Security Team"}]', '550e8400-e29b-41d4-a716-446655440000');

-- Note: The user entries will be automatically created when users sign up through Supabase Auth
-- The handle_new_user() function will create corresponding entries in the public.users table