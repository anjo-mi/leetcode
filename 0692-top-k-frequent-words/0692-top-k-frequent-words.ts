function topKFrequent(words: string[], k: number): string[] {
    const counts:[string,number][] = Object.entries(words.reduce((a,el) => {
        a[el] = (a[el] || 0) + 1;
        return a
    }, {} as Record<string,number>)).sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    return counts.slice(0,k).map(el => el[0]);
};