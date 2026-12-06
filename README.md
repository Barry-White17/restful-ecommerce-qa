
## Application Under Test

**Backend source code:** [RESTful E-Commerce API](https://github.com/mfaisalkhatri/restful-ecommerce)

This project uses the Node.js/Express backend as its application under test. The application is tested directly through HTTP requests; no frontend is required.

- Local API: http://localhost:3004
- Swagger documentation: http://localhost:3004/api-docs

## Evidence

The `evidence/` directory contains execution artifacts demonstrating the results of the QA activities.

Evidence may include:

- Playwright HTML test report
- Terminal test execution output
- API request and response captures
- Screenshots of relevant test results

All evidence must correspond to actual test executions. The HTML report can be regenerated using:

    npm test

    npm run report

See `docs/test-execution-report.md` for the execution summary.
