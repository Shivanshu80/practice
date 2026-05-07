// pattern printing

// *****
// *****
// *****
// *****

for (let i = 1; i <= 4; i++) {
    let stars = ''
    for (let j = 1; j <= 5; j++) {
        stars += '*'
       }
        console.log(stars)
}

//    *****
//   *****
//  *****
// *****

for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=4; j>=i; j--)
    {
        stars += ' '
    }
    for(let k=1; k<=5; k++)
    {
        stars += '*'
    }
    console.log(stars)
}

// *
// **
// ***
// ****
// *****

for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=1; j<=i; j++)
    {
        stars += '*'
    }
    console.log(stars)
}

// *****
// ****
// ***
// **
// *

for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=5; j>=i; j--)
    {
        stars += '*'
    }
    console.log(stars)
}

//     *
//    **
//   ***
//  ****
// ***** 

for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=4; j>=i; j--)
    {
        stars += ' '
    }
    for(let k=1; k<=i; k++)
    {
        stars += '*'
    }
    console.log(stars)
}

// *****
//  ****
//   ***
//    **
//     *

for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=0; j<=i; j++)
    {
        stars += ' '
    }
    for(let k=5; k>=i; k--)
    {
        stars += '*'
    }
    console.log(stars)
}

//    * * * * *
//     * * * *
//      * * *
//       * *
//        *

for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=0; j<=i; j++)
    {
        stars += ' '
    }
    for(let k=5; k>=i; k--)
    {
        stars += ' *'
    }
    console.log(stars)
}


//     * 
//    * * 
//   * * * 
//  * * * * 
// * * * * * 

for(let i=1; i<=5; i++)
{
    stars = ''
    for(let j=4; j>=i; j--)
    {
        stars += ' '
    }
    for(let k=1; k<=i; k++)
    {
        stars += '* '
    }
    console.log(stars)
}

//     *
//    **
//   ***
//  ****
// *****
//  ****
//   ***
//    **
//     *

for (let i = 1; i <= 5; i++) {
    let stars = ''
    for (let j = 4; j >= i; j--) {
        stars += ' '
    }
    for (let k = 1; k <= i; k++) {
        stars += '*'
    }
    console.log(stars)
}
for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=1; j<=i; j++)
    {
        stars += ' '
    }
    for(let k=4; k>=i; k--)
    {
        stars += '*'
    }
    console.log(stars)
}

// *
// **
// ***
// ****
// *****
// ****
// ***
// **
// *

for(let i=1; i<=5; i++)
{
    let stars = ""
    for(let j=1; j<=i; j++)
    {
        stars += '*'
    }
    console.log(stars)
}
for(let i=1; i<=5; i++)
{
    let stars = ''
    for(let j=4; j>=i; j--)
    {
        stars += '*'
    }
    console.log(stars)
}