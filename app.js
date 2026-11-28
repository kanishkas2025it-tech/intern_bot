const {Telegraf}=require('telegraf')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('hi,kanishka welcome')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation( 10.8277, 77.0605)
})
bot.launch();
console.log("bot started")