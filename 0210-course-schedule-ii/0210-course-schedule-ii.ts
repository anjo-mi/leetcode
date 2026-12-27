const buildGraph = (preqs:number[][]):Map<number,number[]> =>{
    const map = new Map<number,number[]>();
    for (const [a,b] of preqs){
        if (!map.has(a)) map.set(a,[b]);
        else{
            const prq = map.get(a);
            prq.push(b);
            map.set(a,prq);
        }
    }
    return map
}

const getSems = (cls:number, crlm:Map<number,number[]>, seen:Set<number>, active:Set<number>):number[] | null =>{
    if (active.has(cls)) return null;
    if (seen.has(cls)) return [];
    seen.add(cls);
    active.add(cls);

    const taken:number[] = [];
    for (const cl of crlm.get(cls) ?? []){
        const res = getSems(cl,crlm,seen,active);
        if (!res) return null;
        taken.push(...res);
    }
    active.delete(cls);
    taken.push(cls);
    return taken;
}

function findOrder(crs: number, preqs: number[][]): number[] {
    const graph = buildGraph(preqs);
    const seen = new Set<number>();
    const active = new Set<number>();
    const order:number[] = [];
    for (let cls = 0; cls < crs; cls++){
        const res = getSems(cls,graph,seen,active);
        if (!res) return [];
        order.push(...res);
    }
    return order;
};

// const getSems = (cls:number, crlm:Map<number,number[]>, seen:Set<number> = new Set()):number[] =>{
//     if (seen.has(cls)) return [];
//     seen.add(cls);

//     const taken:number[] = [];
//     for (const cl of crlm.get(cls) ?? []){
//         taken.push(...getSems(cl,crlm,seen));
//     }
//     taken.push(cls);
//     return taken;
// }

// function findOrder(crs: number, preqs: number[][]): number[] {
//     if (!preqs.length){
//         const res:number[] = [];
//         while (crs > 0){
//             res.push(--crs);
//         }
//         return res;
//     }
//     const graph = buildGraph(preqs);
//     for (const [cls] of graph){
//         const res = getSems(cls,graph);
//         if (res.length === crs) return res;
//     }
//     return [];
// };