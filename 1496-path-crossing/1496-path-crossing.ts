function isPathCrossing(path: string): boolean {
    const steps = new Set<number[]>();
    const allSteps:number[][] = []
    let curr:[number,number] = [0,0];
    steps.add(curr);
    
    const dirs = {N:[0,1], S:[0,-1], E:[1,0], W:[-1,0]};
    for (const dir of path){
        const [dx,dy] = dirs[dir];
        const next:[number,number] = [curr[0] + dx, curr[1] + dy];
        for (const step of steps){
            if (next[0] === step[0] && next[1] === step[1]) return true;
        }
        curr = next;
        steps.add(curr);
    }
    return false;
};