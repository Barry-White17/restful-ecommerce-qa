
# API Test Cases

| Test ID | Requirement | Scenario | Expected Result |
|---|---|---|---|
| TC-AUTH-01 | AUTH-01 | Submit valid credentials | 201 and JWT returned |
| TC-AUTH-02 | AUTH-02 | Submit invalid credentials | 401 |
| TC-AUTH-03 | AUTH-03 | Submit missing credentials | 400 |
| TC-ORD-01 | ORD-01 | Submit valid order array | 201 |
| TC-ORD-02 | ORD-02 | Submit invalid order payload | 400 |
| TC-ORD-03 | ORD-03 | Retrieve all orders | 200 or documented 404 |
| TC-ORD-04 | ORD-04 | Search using valid order criteria | 200 |
| TC-ORD-05 | ORD-05 | Search using unmatched criteria | 404 |
| TC-ORD-06 | ORD-06 | Update existing order with JWT | 200 |
| TC-ORD-07 | ORD-07 | Update order without JWT | 403 |
| TC-ORD-08 | ORD-08 | Partially update existing order | 200 |
| TC-ORD-09 | ORD-09 | Submit empty partial update | 400 |
| TC-ORD-10 | ORD-10 | Delete existing order with JWT | 204 |
| TC-ORD-11 | ORD-11 | Delete all orders with JWT | 204 or documented 404 |
| TC-HEALTH-01 | HEALTH-01 | Request health endpoint | 200 with health data |
| TC-UPLOAD-01 | UPLOAD-01 | Upload supported image with JWT | 200 |
| TC-UPLOAD-02 | UPLOAD-02 | Upload unsupported file format | 400 |
| TC-UPLOAD-03 | UPLOAD-03 | Upload image larger than 5MB | 400 |
| TC-UPLOAD-04 | UPLOAD-04 | Upload without valid JWT | 401 or 403 |

## Execution Status

Not executed.

## Notes

- Response codes are based on the supplied OpenAPI contract.
- Authentication and authorization failures must be checked against actual API behavior.
- Run destructive tests against controlled data only.
