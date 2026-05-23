import { useEffect, useState } from 'react';
import axios from 'axios';

import {
    PieChart,
    Pie,
    Tooltip,
    ResponsiveContainer,
    Cell,
    Legend
} from 'recharts';

const COLORS = ['#2e7d32', '#d32f2f', '#1976d2', '#ed6c02'];

const StatisticsPage = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8081/api/books/stats/quality', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then((response) => {
                setData(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <div style={{
            minHeight: '70vh',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <h1 style={{ fontSize: '42px', marginBottom: '30px' }}>
                Book Quality Statistics
            </h1>

            <div style={{
                width: '600px',
                height: '420px',
                background: '#ffffff',
                borderRadius: '20px',
                padding: '20px'
            }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="count"
                            nameKey="state"
                            cx="50%"
                            cy="50%"
                            innerRadius={80}
                            outerRadius={140}
                            label
                        >
                            {data.map((_, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default StatisticsPage;