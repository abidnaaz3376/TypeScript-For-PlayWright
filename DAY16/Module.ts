export let appname="Calculator";

export function add(a:number, b:number):number
{
    return(a+b);
}

export class formatter
{
    static toUpper(str:string):string
    {
        return str.toUpperCase();
    }
}