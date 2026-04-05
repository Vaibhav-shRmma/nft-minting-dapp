export async function uploadToPinata(
    file:File,
    metadata: {name: string; description: string; attributes: { trait_type: string; value: string}[]}
): Promise<string> {
    const jwt = process.env.NEXT_PUBLIC_PINATA_JWT!;
//UPLOAD IMAGE TO PINATA
    const imageForm = new FormData();
    imageForm.append("file",file);
    const imageResponse = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
        method: "POST",
        headers:{Authorization: `Bearer ${jwt}`},
        body: imageForm,
    });
    const imageData = await imageResponse.json();
    const imageUri = `https://gateway.pinata.cloud/ipfs/${imageData.IpfsHash}`;

    //UPLOAD JSON METADATA
    const metadataJson = {
        name: metadata.name,
        description: metadata.description,
        image: imageUri,
        attributes: metadata.attributes,
    };
    const jsonResponse = await fetch("https://api.pinata.cloud/pinning/pinJSONToIPFS",{
        method: "POST",
        headers: {
            Authorization: `Bearer ${jwt}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            pinataContent: metadataJson,
        }),
    });

    const metadataData = await jsonResponse.json();
    return `https://gateway.pinata.cloud/ipfs/${metadataData.IpfsHash}`;
}