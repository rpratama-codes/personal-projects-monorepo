// app/dynamic-file/route.ts
export async function GET() {
    const sshKeys = [`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAICpWCrihWApfChZZdPMvUGghHj+HeIgueupaxcx/zVKk 35159027+rpratama-codes@users.noreply.github.com`]
    
    const content = sshKeys.join('\n');

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain',
        },
    });
}