export async function query(prompt) {
    const response = await fetch(
        "https://rough-sun-2682.sanusalunkhe310.workers.dev/",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        }
    );

    const result = await response.json();

    console.log("Worker result:", result);

    if (!response.ok) {
        throw new Error(
            `Image generation error: ${response.status} ${JSON.stringify(result)}`
        );
    }

    return result.image;
}