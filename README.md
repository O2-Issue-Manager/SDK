# O2 Issue Manager SDK

The official Node.js SDK for O2 Issue Manager.

## Installation

```bash
npm install @o2/sdk
```

## Usage

```javascript
const O2Client = require('@o2/sdk');

const client = new O2Client('YOUR_API_KEY');

client.getIssues().then(issues => {
  console.log(issues);
});
```
