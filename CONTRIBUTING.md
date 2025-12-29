# Contributing to Nepal Renewable Energy Planner

We welcome contributions to the Nepal Renewable Energy Planner! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally
3. Create a new branch for your feature or bug fix
4. Make your changes
5. Test your changes thoroughly
6. Submit a pull request

## Development Setup

1. Install Node.js (version 14 or higher)
2. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/nepal-renewable-energy-planner.git
   cd nepal-renewable-energy-planner
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Set up environment variables:
   ```bash
   cp .env.example .env
   # Add your Google Maps API key to .env
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Code Style Guidelines

### JavaScript
- Use ES6+ features where appropriate
- Follow consistent indentation (2 spaces)
- Use meaningful variable and function names
- Add comments for complex logic
- Use async/await for asynchronous operations

### HTML/EJS
- Use semantic HTML elements
- Maintain proper indentation
- Include alt text for images
- Ensure accessibility compliance

### CSS
- Use Tailwind CSS classes when possible
- Follow mobile-first responsive design
- Use consistent naming conventions
- Group related styles together

## Commit Message Guidelines

Use clear and descriptive commit messages:

- `feat: add wind energy calculator`
- `fix: correct solar irradiance calculation for Pokhara`
- `docs: update installation instructions`
- `style: improve mobile responsiveness`
- `refactor: optimize calculation functions`
- `test: add unit tests for hydropower calculator`

## Pull Request Process

1. Ensure your code follows the style guidelines
2. Update documentation if necessary
3. Add or update tests for new features
4. Ensure all tests pass
5. Update the README.md if needed
6. Submit a pull request with a clear description

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] All tests pass

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
```

## Feature Requests

When suggesting new features:

1. Check if the feature already exists or is planned
2. Create a detailed issue describing:
   - The problem you're trying to solve
   - Your proposed solution
   - Any alternatives considered
   - Additional context or screenshots

## Bug Reports

When reporting bugs:

1. Use a clear and descriptive title
2. Describe the exact steps to reproduce
3. Include expected vs actual behavior
4. Add screenshots if applicable
5. Include system information:
   - OS and version
   - Browser and version
   - Node.js version

## Areas for Contribution

We especially welcome contributions in these areas:

### High Priority
- Wind energy calculator implementation
- Mobile app development
- Multi-language support (Nepali translation)
- User authentication and project saving
- Advanced financial modeling

### Medium Priority
- Weather data integration
- Supplier/installer directory
- Energy storage calculations
- Grid integration analysis
- Environmental impact assessment

### Low Priority
- Advanced charting and visualization
- Export functionality (PDF reports)
- Social sharing features
- Blog/news section
- Community forum

## Code Review Process

1. All submissions require review from maintainers
2. Reviews focus on:
   - Code quality and style
   - Functionality and correctness
   - Performance implications
   - Security considerations
   - Documentation completeness

3. Address review feedback promptly
4. Be open to suggestions and improvements

## Testing Guidelines

### Manual Testing
- Test all calculators with various inputs
- Verify responsive design on different devices
- Check browser compatibility
- Test Google Maps integration

### Automated Testing
- Write unit tests for calculation functions
- Add integration tests for API endpoints
- Include end-to-end tests for critical user flows

## Documentation

When contributing:
- Update relevant documentation
- Add inline code comments
- Update API documentation
- Include examples for new features

## Community Guidelines

- Be respectful and inclusive
- Help others learn and grow
- Provide constructive feedback
- Follow the code of conduct

## Questions?

If you have questions about contributing:
- Create an issue for discussion
- Join our community discussions
- Contact maintainers directly

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Project documentation

Thank you for contributing to Nepal's renewable energy future! 🌱⚡