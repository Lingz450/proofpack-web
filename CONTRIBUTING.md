# Contributing to ProofPack

Thank you for your interest in contributing to ProofPack! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

1. **Fork the repository** and clone it locally
2. **Install dependencies**: `npm install` or `bun install`
3. **Set up the database**: `npm run prisma:migrate`
4. **Run the development server**: `npm run dev`

## 📋 Development Workflow

### Branch Naming

- `feature/` - New features (e.g., `feature/add-dark-mode`)
- `fix/` - Bug fixes (e.g., `fix/upload-error`)
- `docs/` - Documentation updates (e.g., `docs/update-readme`)
- `refactor/` - Code refactoring (e.g., `refactor/storage-layer`)
- `test/` - Test additions/updates (e.g., `test/add-upload-tests`)

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add dark mode toggle
fix: resolve upload error for large files
docs: update installation instructions
```

### Code Style

- **TypeScript**: Use TypeScript for all new code
- **Formatting**: Run `npm run lint` before committing
- **Components**: Use functional components with hooks
- **Naming**: Use PascalCase for components, camelCase for functions/variables
- **Imports**: Group imports (React, Next.js, local, styles)

### Testing

- Write tests for new features using Vitest
- Run tests with `npm test`
- Ensure all tests pass before submitting a PR

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to reproduce**: Detailed steps to reproduce the bug
3. **Expected behavior**: What you expected to happen
4. **Actual behavior**: What actually happened
5. **Environment**: OS, browser, Node.js version
6. **Screenshots**: If applicable

## ✨ Suggesting Features

When suggesting features, please include:

1. **Problem**: What problem does this feature solve?
2. **Solution**: Describe your proposed solution
3. **Alternatives**: Any alternative solutions you've considered
4. **Additional context**: Mockups, examples, etc.

## 📝 Pull Request Process

1. **Update documentation**: Update README.md if needed
2. **Add tests**: Include tests for new features
3. **Run linter**: Ensure `npm run lint` passes
4. **Run tests**: Ensure `npm test` passes
5. **Update changelog**: Add entry to CHANGELOG.md (if exists)
6. **Write clear PR description**: 
   - What changes were made?
   - Why were these changes needed?
   - Any breaking changes?

### PR Checklist

- [ ] Code follows the project's style guidelines
- [ ] Self-review of code completed
- [ ] Comments added for complex code
- [ ] Documentation updated (if needed)
- [ ] No new warnings generated
- [ ] Tests added/updated (if applicable)
- [ ] All tests passing
- [ ] PR title follows conventional commits

## 🏗️ Project Structure

```
proofpack-web/
├── prisma/              # Database schema and migrations
├── src/
│   ├── app/            # Next.js app router pages
│   │   ├── api/       # API routes
│   │   ├── dashboard/ # Dashboard pages
│   │   └── share/     # Public sharing pages
│   ├── components/    # Reusable React components
│   └── lib/           # Utility functions
├── tests/             # Test files
└── public/            # Static assets
```

## 🎯 Areas for Contribution

### High Priority
- Real authentication system (OAuth, magic links)
- Cloud storage integration (S3, R2)
- Email/WhatsApp notifications
- Mobile responsiveness improvements
- Accessibility enhancements

### Medium Priority
- Dark/light theme toggle
- Internationalization (i18n)
- Advanced search and filtering
- Document templates
- Bulk operations

### Good First Issues
- UI polish and animations
- Documentation improvements
- Bug fixes
- Test coverage
- Error message improvements

## 🤝 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Examples of behavior that contributes to a positive environment:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Examples of unacceptable behavior:**
- Trolling, insulting/derogatory comments, personal/political attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct which could reasonably be considered inappropriate

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💬 Questions?

- Open a [GitHub Discussion](https://github.com/your-repo/discussions)
- Join our community chat (if available)
- Tag maintainers in your issue

## 📄 License

By contributing to ProofPack, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to ProofPack! 🎉

