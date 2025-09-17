# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a monthly cash flow tracking application repository. Currently in the initial setup phase with Claude Code infrastructure configured but no source code yet implemented.

## Development Environment

### MCP Servers Configuration
The project is configured with the following MCP servers in `.mcp.json`:

- **context7**: Documentation and library reference lookup
- **playwright**: Browser automation and E2E testing
- **supabase**: Database operations and backend services (read-only mode)

### Claude Code Agent
A frontend-developer agent is configured in `.claude/agents/` specializing in:
- React component architecture and hooks
- Responsive design with Tailwind/CSS-in-JS
- State management (Redux, Zustand, Context API)
- Frontend performance optimization
- Accessibility implementation (WCAG compliance)

### Notification System
Post-tool-use hooks are configured to show desktop notifications when tools complete execution.

## Architecture Notes

Since this is a cash flow tracking application, the likely architecture will include:

### Frontend Components
- Dashboard for cash flow visualization
- Income/expense input forms
- Monthly/yearly reporting views
- Category management
- Data export functionality

### Backend Considerations
- Supabase integration for data persistence
- User authentication and data security
- Real-time data synchronization
- CSV/Excel import/export capabilities

### Key Development Patterns
When implementing this application:
- Use the frontend-developer agent for React component development
- Leverage Supabase MCP server for database schema and queries
- Use Playwright for testing user workflows like data entry and reporting
- Apply Context7 for framework-specific documentation and best practices

## Getting Started

This repository is currently empty of source code. When beginning development:

1. Initialize the project structure (package.json, framework setup)
2. Set up Supabase project and configure environment variables
3. Implement core data models for cash flow tracking
4. Build the main dashboard and input components
5. Add testing infrastructure with Playwright

The configured MCP servers and agent will provide specialized assistance throughout the development process.

## Git Commit Guidelines

### Commit Message Rules
- **Language**: Use Korean for all commit messages
- **Style**: Keep messages concise and clear
- **Content**: Focus on what changed, not implementation details
- **Restrictions**: Do not include Claude-related references, AI generation notes, or co-authorship attribution

### Examples
- ✅ Good: `초기 프로젝트 설정 및 MCP 서버 구성`
- ✅ Good: `현금 흐름 대시보드 컴포넌트 추가`
- ❌ Bad: `Generated with Claude Code`
- ❌ Bad: `Co-Authored-By: Claude`