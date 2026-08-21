# Vantage machine monitoring dashboard

This is a dependency-free frontend prototype for a multi-tenant WECON V-BOX monitoring and control platform.

## Run it

Open `index.html` in a modern browser. A local web server is preferable once Node.js is installed, but is not required for this prototype.

## Included

- Super-admin dashboard and tenant context
- Machine fleet status and V-BOX identifiers
- Tag explorer with read-only and write-enabled permissions
- Command confirmation form with audit-log style command history
- Responsive dashboard styling

## Before connecting real equipment

Do **not** connect the browser directly to V-Net or a PLC. Add a backend that holds API credentials, applies tenant/tag permissions, queues write commands, validates command values, and records audit logs. Confirm WECON's V-Net API documentation, authentication method, and remote-write support for your V-BOX model.
