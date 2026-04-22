
import React, { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import Chart from "../components/Chart";
import CustomCard from "../components/Card";
import { fetchFinancialData } from "../services/api";

function Dashboard() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const getData = async () => {
            const result = await fetchFinancialData();

            const dummyData = [
                { name: "Jan", value: 400 },
                { name: "Feb", value: 700 },
                { name: "Mar", value: 300 },
                { name: "Apr", value: 900 },
            ];

            setData(result.length ? result : dummyData);
        };

        getData();
    }, []);

    return (
        <div style={{ padding: "20px", marginLeft: "240px" }}>
            <h2>Dashboard Overview</h2>

            {/* Cards */}
            <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                    <CustomCard title="Revenue" value="$12,000" />
                </Grid>
                <Grid item xs={12} md={4}>
                    <CustomCard title="Expenses" value="$8,000" />
                </Grid>
                <Grid item xs={12} md={4}>
                    <CustomCard title="Profit" value="$4,000" />
                </Grid>
            </Grid>

            {/* Chart */}
            <div style={{ marginTop: "30px" }}>
                <Chart data={data} />
            </div>
        </div>
    );
}

export default Dashboard;