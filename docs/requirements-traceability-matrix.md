
# Requirements Traceability Matrix

| Requirement ID | API Endpoint | Test Scenario | Priority |
|---|---|---|---|
| AUTH-01 | POST /auth | Authenticate with valid credentials | High |
| AUTH-02 | POST /auth | Reject invalid credentials | High |
| AUTH-03 | POST /auth | Reject missing credentials | High |
| ORD-01 | POST /addOrder | Create valid orders | High |
| ORD-02 | POST /addOrder | Reject invalid order payload | High |
| ORD-03 | GET /getAllOrders | Retrieve all orders | High |
| ORD-04 | GET /getOrder | Retrieve order using query parameters | High |
| ORD-05 | GET /getOrder | Handle unmatched search criteria | Medium |
| ORD-06 | PUT /updateOrder/{id} | Update order with valid token | High |
| ORD-07 | PUT /updateOrder/{id} | Reject missing or invalid token | High |
| ORD-08 | PATCH /partialUpdateOrder/{id} | Partially update an order | High |
| ORD-09 | PATCH /partialUpdateOrder/{id} | Reject empty update payload | Medium |
| ORD-10 | DELETE /deleteOrder/{id} | Delete an order with valid token | High |
| ORD-11 | DELETE /deleteAllOrders | Delete all orders with valid token | High |
| HEALTH-01 | GET /health | Verify API health response | High |
| UPLOAD-01 | POST /imageUpload | Upload supported image with valid token | Medium |
| UPLOAD-02 | POST /imageUpload | Reject unsupported file format | Medium |
| UPLOAD-03 | POST /imageUpload | Reject file exceeding documented size limit | Medium |
| UPLOAD-04 | POST /imageUpload | Reject missing or invalid authentication | High |

## Coverage Notes

- Requirements are derived from the supplied OpenAPI specification.
- Actual behavior and response codes must be verified during execution.
- Destructive order deletion tests must use controlled test data.
- Image upload tests require valid test files.
