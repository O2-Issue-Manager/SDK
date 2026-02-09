const axios = require('axios');

class O2Client {
    constructor(apiKey, baseUrl = 'https://api.o2-issue-manager.com') {
        this.client = axios.create({
            baseURL: baseUrl,
            headers: {
                'Authorization': `Bearer ${apiKey}`
            }
        });
    }

    async getIssues() {
        const response = await this.client.get('/issues');
        return response.data;
    }

    async createIssue(issue) {
        const response = await this.client.post('/issues', issue);
        return response.data;
    }
}

module.exports = O2Client;
