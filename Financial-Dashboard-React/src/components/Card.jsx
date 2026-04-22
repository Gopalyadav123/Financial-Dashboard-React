

import { Card, CardContent, Typography } from "@mui/material";

function CustomCard({ title, value }) {
    return (
        <Card sx={{ minWidth: 200 }}>
            <CardContent>
                <Typography color="text.secondary">
                    {title}
                </Typography>
                <Typography variant="h5">
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );
}

export default CustomCard;