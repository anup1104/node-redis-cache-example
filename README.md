---------------------Commonds---------------------------
set key value
get key
DEL key
EXIST key
ttl key
expire key Time
SETEX key TimeToExpire value ----This is set the key value and expire time

---------------------For list-----------------------------
lpush friends(i.e. name of list) mike
rpush friends joe

To get list-------------
lrange friends 0 -1

lpop friends
rpop friends

--------------------------SET--------------------
SADD hobbies "weight lifting"
SMEMBERS hobbies

SREM hobbies "weight lifting"


------------------Hash---------------------------
HSET person name joe
HSET person age 21

HGETALL person age
HGETALL person

HDEL person age

HEXISTS person name
