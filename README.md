## Graftcode version

This fork replaces the gRPC transport (`customers.proto`, `grpc`, `@grpc/proto-loader`) with [Graftcode](https://www.graftcode.com) while preserving the two-process architecture: the Express + Handlebars web client on port `3000` calls the remote `CustomerService` backend hosted by Graftcode Gateway (`gg`) on port `30043` over WebSockets.

### What changed

- **Backend (`server/server.js`, `server/package.json`, `customers.proto` removed):** Replaced the gRPC server and protobuf schema in place with a plain Node.js module exporting `Customer` and `CustomerService` (`getAll`, `get`, `insert`, `update`, `remove`) hosted by `gg --runtime nodejs --modules ./server`.
- **Caller (`client/client.js`, `client/index.js`, `package.json`, `.npmrc`):** Replaced the gRPC client stub with the generated `@graft/npm-customer-service` graft package (`GraftConfig.host = process.env.CUSTOMER_SERVICE_HOST || "ws://127.0.0.1:30043/ws"`, `GraftConfig.stateless = true`) and converted the Express route handlers to `async/await` with `next(err)` error propagation.
- **No native C++ gRPC addon:** Removing the deprecated `grpc@1.24.2` package allows clean installation and execution on modern Node.js (tested on Node.js v24.22.3).

### Diff from upstream (`f553b41..83f8438`)

| Scope | Files | Insertions | Deletions |
| --- | ---: | ---: | ---: |
| Caller (`client/client.js`, `client/index.js`, `package.json`, `.npmrc`) | 4 | +45 | -59 |
| Backend (`server/server.js`, `server/package.json`, `customers.proto` deleted) | 3 | +94 | -93 |
| Git ignore (`.gitignore`) | 1 | +2 | -1 |
| **Code-only total (excl. `package-lock.json`)** | **8** | **+141** | **-153** |
| Lockfile (`package-lock.json`) | 1 | +769 | -1083 |
| **All files total** | **9** | **+910** | **-1236** |

### How to run

Prerequisites: Node.js and [Graftcode Gateway (`gg`)](https://www.graftcode.com/docs) (`curl -fsSL https://grft.dev/get/gg | sh`).

1. Install dependencies:

```bash
npm install
(cd server && npm install)
```

2. Start the backend service with Graftcode Gateway on port `30043`:

```bash
npm start
# runs: gg --runtime nodejs --modules ./server --port 30043 --httpPort 30044 --tcpPort 30045
```

3. In a second terminal, start the Express web client on port `3000`:

```bash
node client/index.js
```

4. Open `http://localhost:3000/` to list, add, edit, and remove customers.

### Links

- [Graftcode](https://www.graftcode.com)
- [Graftcode Documentation](https://www.graftcode.com/docs)

---

# gRPC and Node CRUD

This project is separated in two parts:
- Server: where gRPC serves the remote calls defined in the proto file
- Client: Express/Node/Bootstrap web page to CRUD the server operations.

In order to run this app, issue in separate command line windows:
- Inside the /client folder: `node index`
- Inside the /root folder: `npm start`

Then, go to http://localhost:3000/ and test it out.
