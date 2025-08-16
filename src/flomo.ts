export class FlomoClient {

private readonly apiUrl:string;

  constructor(apiUrl:string) {
    this.apiUrl = apiUrl;
  }

  async writeNote(content: string) {
    try {
        if (!content) {
            throw new Error("Content is required");
        }

        const req = {
            content,
        };

        const response = await fetch(this.apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(req),
        });

        if(!response.ok) {
            throw new Error(`Failed to write note: ${response.statusText}`);
        }
        return response.json();
        
    }catch (error) {
        throw error;
    }
  }
}