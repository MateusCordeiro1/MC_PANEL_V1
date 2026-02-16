
const axios = require('axios');

async function getSpigotFallbackVersions() {
    console.log('Returning a static, comprehensive list of Spigot versions to build.');
    const versions = [
        "latest", "1.21", "1.20.6", "1.20.5", "1.20.4", "1.20.3", "1.20.2", "1.20.1", "1.20",
        "1.19.4", "1.19.3", "1.19.2", "1.19.1", "1.19", "1.18.2", "1.18.1", "1.18", "1.17.1", "1.17",
        "1.16.5", "1.16.4", "1.16.3", "1.16.2", "1.16.1", "1.15.2", "1.15.1", "1.15", "1.14.4",
        "1.14.3", "1.14.2", "1.14.1", "1.14", "1.13.2", "1.13.1", "1.13", "1.12.2", "1.12.1",
        "1.12", "1.11.2", "1.11.1", "1.11", "1.10.2", "1.10", "1.9.4", "1.9.2", "1.9", "1.8.8",
        "1.8.7", "1.8.6", "1.8.5", "1.8.4", "1.8.3", "1.8", "1.7.10", "1.7.9", "1.7.8", "1.7.5", "1.7.2",
        "1.6.4", "1.6.2", "1.6.1", "1.5.2", "1.5.1", "1.4.7", "1.4.6", "1.4.5"
    ];
    return Promise.resolve(versions.map(v => ({ value: v, text: `Build MC ${v}` })));
}

async function getSpigotVersions() {
    try {
        console.log('Fetching all Spigot versions from hub...');
        const spigotVersionsApiUrl = 'https://hub.spigotmc.org/versions/';
        const response = await axios.get(spigotVersionsApiUrl);
        const versionFiles = response.data;

        const versions = versionFiles
            .map(file => file.replace('.json', ''))
            .filter(v => v.match(/^(\d+\.\d+)(\.\d+)?$/)) // Filter for valid version formats
            .sort((a, b) => { // Correctly sort version numbers
                const aParts = a.split('.').map(Number);
                const bParts = b.split('.').map(Number);
                const len = Math.max(aParts.length, bParts.length);
                for (let i = 0; i < len; i++) {
                    const aVal = aParts[i] || 0;
                    const bVal = bParts[i] || 0;
                    if (aVal !== bVal) return bVal - aVal;
                }
                return 0;
            });

        if (versions.length > 0) {
            console.log(`Successfully fetched ${versions.length} Spigot versions.`);
            const allVersions = ["latest", ...versions];
            return allVersions.map(v => ({ value: v, text: `Build MC ${v}` }));
        } else {
            console.warn('Fetched Spigot version list was empty, using fallback.');
            return getSpigotFallbackVersions();
        }
    } catch (error) {
        console.error('Error fetching Spigot versions dynamically, using fallback list:', error.message);
        return getSpigotFallbackVersions();
    }
}

getSpigotVersions().then(versions => console.log(JSON.stringify(versions, null, 2)));
