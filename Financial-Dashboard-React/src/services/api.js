export const fetchFinancialData = async () => {
    try {
        const res = await fetch("https://api.example.com/data");
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
};