<?php
return [
 'site_name'=>'Elektrokomplex Mérnöki Megoldások', 'site_url'=>'http://127.0.0.1:8020', 'timezone'=>'Europe/Budapest',
 'dsn'=>getenv('ELEKTRO_DB_DSN')?:'sqlite:'.__DIR__.'/elektrokomplex.sqlite', 'db_user'=>getenv('ELEKTRO_DB_USER')?:null, 'db_password'=>getenv('ELEKTRO_DB_PASSWORD')?:null,
 'phone'=>'', 'email'=>'', 'notification_email'=>'',
 'booking_hours'=>[1=>['09:00','17:00'],2=>['09:00','17:00'],3=>['09:00','17:00'],4=>['09:00','17:00'],5=>['09:00','17:00']],
 'travel_fees'=>['Pécs'=>null,'Dél-Baranya'=>null,'Siklós'=>null,'Harkány'=>null,'Budapest'=>null],
];
