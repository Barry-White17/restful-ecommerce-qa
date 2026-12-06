# API Test Plan

## Project
RESTful E-Commerce API Quality Assessment

## Objective
Verify API functionality, authentication, input validation,
response contracts, and error handling.

## Scope

### Authentication
- POST /auth
- Valid and invalid credentials
- Missing credentials
- JWT response validation

### Orders
- POST /addOrder
- GET /getAllOrders
- GET /getOrder
- PUT /updateOrder/{id}
- PATCH /partialUpdateOrder/{id}
- DELETE /deleteOrder/{id}
- DELETE /deleteAllOrders

### Health
- GET /health

### Image Upload
- POST /imageUpload
- Authentication
- Supported file formats
- File size validation

## Test Approach
- Positive functional testing
- Negative testing
- Authentication and authorization testing
- Request and response validation
- Boundary and input validation
- CRUD workflow testing

## Tools
- Playwright API testing
- TypeScript
- Node.js
- Swagger / OpenAPI
- GitHub Actions

## Entry Criteria
- API server is running.
- Swagger specification is available.
- Test environment is accessible.

## Exit Criteria
- Planned tests have been executed.
- Failures have been investigated.
- Test evidence and execution results are documented.

## Out of Scope
- Frontend testing
- Performance and load testing
- Production security assessment

## Risks
- Shared or persistent API data may affect test results.
- Authentication tokens may expire.
- Destructive tests may remove existing orders.