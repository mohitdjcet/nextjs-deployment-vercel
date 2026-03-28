export const metadata={
    title:"Mohit Decodes",
    description:"Next.js deployment app on Vercel"
}

export default function RootLayout({children}){
    return(
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    )
}