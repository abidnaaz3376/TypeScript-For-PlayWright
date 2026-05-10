//break
//break statement will jump the loop

for(let i:number=1; i<=10; i++)
    {
        if(i==6)
            {
                break;
            }
        console.log(i);
    }
//Continue
//Continue will skip the conditioned value and remaning will print

for(let j:number=1; j<=10; j++)
    {
        if(j==3 || j==6 || j==9)
            {
                continue;
            }
        console.log(j);
    }