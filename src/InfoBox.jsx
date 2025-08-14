import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
export default function InfoBox( {info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL = "https://images.unsplash.com/photo-1652238041291-0a4433e41d48?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1649711580630-1caa1f451074?q=80&w=1963&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1706331136483-0868cd2ae147?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


    
    return(
        <div className = "InfoBox">
           
            <Card sx={{ maxWidth: 450 }}>
      <CardMedia
        sx={{ height: 250 }}
        image= {info.humidity >70 ? RAIN_URL : info.temp>20 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <p> Temperature = {info.temp}&deg;C</p>
            <p> Humidity = {info.humidity}</p>
            <p> Min Temp = {info.tempMin}&deg;C</p>
            <p> Max Temp = {info.tempMax}&deg;C</p>
            <p>
                The weather can be described as <b>{info.weather}</b> and feels like {info.FeelsLike}&deg;C
            </p>

        </Typography>
      </CardContent>
      
    </Card>
        </div>
    );
};