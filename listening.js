// リスニング（音声は端末の読み上げ機能で再生）
// lines: "A:"=女性風 / "B:"=男性風 / "N:"=ナレーター / "Q:"=質問
// type 1: 会話の最後の発言への返事を選ぶ（第1部）  type 2: 会話や文章の内容の質問に答える（第2・3部）
const LISTEN = [
// ---- 第1部形式：返事を選ぶ ----
{t:1,lines:["A: Hi, Tom. Are you going to the school festival tomorrow?","B: Yes, I am. Are you?","A: Of course. What time should we meet?"],choices:["At the school gate.","At ten o'clock.","By bus."],ans:1,exp:"What time =「何時に」→ 時刻で答える。"},
{t:1,lines:["A: Would you like some more cake?","B: Yes, please. It's delicious."],choices:["Here you are.","You're welcome.","I don't know."],ans:0,exp:"もっと欲しい人に渡すとき Here you are."},
{t:1,lines:["A: Excuse me. Where is the post office?","B: It's next to the bank."],choices:["Thank you very much.","I'm sorry.","Yes, it is."],ans:0,exp:"道を教えてもらったのでお礼。"},
{t:1,lines:["A: I have a headache today.","B: That's too bad. Did you take any medicine?"],choices:["Yes, I took some this morning.","No, I don't like it.","Yes, it's mine."],ans:0,exp:"Did you take ～? には Yes, I did. 系で答える。"},
{t:1,lines:["A: How was your English test?","B: I got a good score!"],choices:["That's great!","That's too bad.","See you later."],ans:0,exp:"良い点だったので「すごいね！」。"},
{t:1,lines:["A: Can you help me with my homework?","B: Sure. Which subject?"],choices:["Math, please.","Yes, I can.","About two hours."],ans:0,exp:"Which subject? = どの教科？ → 教科名で答える。"},
{t:1,lines:["A: Let's go to the beach this weekend.","B: Sounds good. How are we going to get there?"],choices:["By train.","For two days.","Every Sunday."],ans:0,exp:"How ～ get there? = 手段を答える。"},
{t:1,lines:["A: I'm sorry. I forgot your book.","B: That's OK."],choices:["Bring it tomorrow, please.","I'm fine, thank you.","Yes, I do."],ans:0,exp:"忘れ物の謝罪に「明日持ってきて」。"},
{t:1,lines:["A: Hello. This is Mike. May I speak to Kate?","B: I'm sorry, she isn't home now."],choices:["Then I'll call again later.","Nice to meet you.","She is my sister."],ans:0,exp:"不在 → 「また後でかけます」。"},
{t:1,lines:["A: What do you want to be in the future?","B: I want to be a teacher."],choices:["That's a good idea.","I went there.","It's on the desk."],ans:0,exp:"将来の夢に対する相づち。"},
// ---- 第2部形式：会話の質問 ----
{t:2,lines:["A: Dad, can I use your computer?","B: Sorry, I need it for my work now. You can use it after dinner.","A: OK. I'll do my homework first.","Q: What will the girl do first?"],choices:["Use the computer.","Do her homework.","Have dinner."],ans:1,exp:"I'll do my homework first."},
{t:2,lines:["A: Are you ready to order?","B: Yes. I'd like a hamburger and orange juice.","A: Anything else?","B: No, that's all.","Q: What does the man order?"],choices:["A hamburger and orange juice.","A pizza and tea.","Only orange juice."],ans:0,exp:"hamburger and orange juice。"},
{t:2,lines:["A: Mom, where is my blue bag?","B: It's under the table in the kitchen.","A: Oh, I see it. Thanks.","Q: Where is the boy's bag?"],choices:["In his room.","Under the table.","On the sofa."],ans:1,exp:"under the table。"},
{t:2,lines:["A: Let's play tennis tomorrow.","B: I can't. I have a piano lesson in the morning. How about the afternoon?","A: OK. Let's meet at two o'clock.","Q: When will they play tennis?"],choices:["In the morning.","At two in the afternoon.","At night."],ans:1,exp:"午後2時に会う。"},
{t:2,lines:["A: You look tired, Ken.","B: I stayed up late last night. I watched a soccer game on TV.","Q: Why is Ken tired?"],choices:["He played soccer.","He studied hard.","He went to bed late."],ans:2,exp:"stayed up late = 夜更かし。"},
{t:2,lines:["A: What are you going to do this summer?","B: I'm going to visit my grandmother in Hokkaido. How about you?","A: I'm going to stay home and practice the guitar.","Q: What is the girl going to do this summer?"],choices:["Visit Hokkaido.","Practice the guitar.","Go to a music school."],ans:1,exp:"女の子は家でギターの練習。"},
{t:2,lines:["A: Excuse me. How much is this T-shirt?","B: It's twenty dollars.","A: That's a little expensive. Do you have a cheaper one?","B: Yes. This one is fifteen dollars.","Q: How much is the cheaper T-shirt?"],choices:["Twenty dollars.","Fifteen dollars.","Fifty dollars."],ans:1,exp:"fifteen dollars。"},
{t:2,lines:["A: The movie starts at six. Let's meet at the station at five thirty.","B: Can we meet a little earlier? I want to buy popcorn.","A: OK. Let's meet at five.","Q: What time will they meet?"],choices:["At five.","At five thirty.","At six."],ans:0,exp:"最終的に at five。"},
// ---- 第3部形式：文章（ナレーション） ----
{t:2,lines:["N: Yuki likes cooking. Last Sunday, she made a cake for her mother's birthday. Her mother was very happy. Next month, Yuki will make cookies for her friends.","Q: What will Yuki make next month?"],choices:["A cake.","Cookies.","Dinner."],ans:1,exp:"Next month ... cookies。"},
{t:2,lines:["N: Attention, students. The school bus will leave at three thirty today, not at four. Please be at the bus stop by three twenty.","Q: What time will the bus leave today?"],choices:["At three twenty.","At three thirty.","At four."],ans:1,exp:"three thirty。"},
{t:2,lines:["N: Tom has a dog named Max. Every morning, Tom takes Max to the park. They run together for thirty minutes. Tom says that it is good for both of them.","Q: What does Tom do every morning?"],choices:["He goes to the park with his dog.","He cooks breakfast.","He goes to a dog school."],ans:0,exp:"毎朝犬を公園に連れて行く。"},
{t:2,lines:["N: Welcome to the City Zoo. The zoo is open from nine to five. You can see the pandas at ten and two. Please do not give food to the animals.","Q: What can people do at ten?"],choices:["Give food to animals.","See the pandas.","Buy a ticket."],ans:1,exp:"pandas at ten and two。"},
{t:2,lines:["N: Hi, I'm Sara. I live in Canada. I like winter because I can ski. My brother likes summer better. He enjoys swimming in the lake.","Q: Why does Sara like winter?"],choices:["She can swim.","She can ski.","She can go to school."],ans:1,exp:"because I can ski。"}
];
