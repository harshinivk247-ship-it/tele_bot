const {Telegraf}=require('telegraf')
let dotevn=require('dotenv')
dotevn.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('enna da motta payaley vantiya')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.82696 ,77.06015)
})
bot.launch()
console.log("vanten vanten")