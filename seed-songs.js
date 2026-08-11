const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const songsData = [
  // 1. V-Pop: Sơn Tùng M-TP
  {
    title: "Nơi Này Có Anh",
    artist: "Sơn Tùng M-TP",
    key: "C",
    tempo: 96,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=FN7ALfpGxiI",
    chords: `[C]Em là ai từ [G]đâu bước đến nơi đây dịu [Am]dàng chân phương
[F]Em là ai tựa [C]như ánh nắng ban mai ngọt [G]ngào trong sương
[C]Ngắm em thật [G]lâu con tim anh yếu [Am]mềm
[F]Đắm say từ [C]phút đó từng [G]giây trôi yêu thêm.
 
Bao ngày [C]qua bình minh đánh thức lê thê ngày [G]buồn trong anh
Bao ngày [Am]qua ơ thờ chẳng thấy nụ cười đâu [Em]đây
Rồi [F]em đến, rồi [C]em đến, đã [Dm]mang đi những muộn [G]phiền.
 
ĐK:
Cầm [C]tay anh, tựa [G]vai anh, kề [Am]bên anh
Nơi này có [Em]anh
[F]Gió mang câu tình [C]ca
Ngàn [Dm]ánh sao rơi nâng đôi [G]chân
 
Lại [C]đây với anh, mình [G]cùng chung bước
[Am]Ngày tháng êm [Em]đềm
[F]Gió mang câu tình [C]ca
Ngàn [Dm]ánh sao rơi nâng đôi [G]chân.`
  },
  // 2. V-Pop: HIEUTHUHAI
  {
    title: "Ngủ Một Mình",
    artist: "HIEUTHUHAI, Negav",
    key: "Am",
    tempo: 110,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[Am]Sáng thức giấc anh thấy mình [Em]bơ vơ
[F]Cứ nhớ em anh đâu ngờ [C]bây giờ
[Am]Trong căn phòng [Em]khép kín
[F]Em quay lưng [G]đi mất rồi.
 
[Am]Yeah anh không muốn phải [Em]ngủ một mình
[F]Nhưng em lại nói không [C]thể cùng
[Am]Nhìn qua ô cửa [Em]chớp
[F]Nhìn theo những kỷ [G]niệm phai màu.
 
[Am]Tình yêu kia như ánh [Em]sáng
[F]Lướt qua rồi vội [C]tan nhanh
[Am]Anh nơi đây ngóng [Em]trông em
[F]Chỉ còn mỗi anh [G]thôi.`
  },
  // 3. V-Pop: tlinh
  {
    title: "Nếu Lúc Đó",
    artist: "tlinh",
    key: "F",
    tempo: 85,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[F]Nếu lúc đó ta [G]không quá vội vàng
[Em]Nếu lúc đó ta [Am]biết lắng nghe nhau
[F]Thì có lẽ bây [G]giờ mọi chuyện đã [C]khác.
 
[F]Em đã cố tìm [G]lại từng ký ức
[Em]Trong căn phòng vắng [Am]lặng
[F]Chỉ còn tiếng mưa [G]rơi ngoài hiên [C]vắng.
 
[F]Bao nhiêu nước [G]mắt rơi
[Em]Cũng không [Am]đủ để phai
[F]Đi vết thương [G]trong tim này [C]người ơi.`
  },
  // 4. V-Pop: Wren Evans
  {
    title: "Từng Quen",
    artist: "Wren Evans",
    key: "G",
    tempo: 105,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[G]Từng là người quen [D]thân nhất
[Em]Từng chia sẻ mọi [Bm]điều
[C]Mà giờ gặp lại [G]như người lạ
[Am]Không thể nói [D]nên lời.
 
[G]Bao nhiêu kỷ niệm [D]qua rồi
[Em]Như gió bay ngang [Bm]trời
[C]Chỉ còn lại [G]những tiếc nuối
[Am]Về một thời [D]đã xa.
 
[G]Anh vẫn mong em [D]sẽ vui
[Em]Bên người mới [Bm]em ơi
[C]Dù cho đôi ta [G]không thể
[Am]Trở lại như [D]lúc đầu [G]được.`
  },
  // 5. US-UK: Taylor Swift
  {
    title: "Love Story",
    artist: "Taylor Swift",
    key: "D",
    tempo: 119,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=8xg3vE8Ie_E",
    chords: `[D]We were both young when I first saw you
I [Bm]close my eyes, and the flashback starts
I'm standing [G]there
On a balcony in summer [A]air
 
[D]See the lights, see the party, the ball gowns
[Bm]See you make your way through the crowd
And say, [G]"Hello"
Little did I [A]know
 
That you were [D]Romeo, you were throwing pebbles
And my [Bm]daddy said, "Stay away from Juliet"
And I was [G]crying on the staircase
Begging you, [A]"Please don't go," and I said
 
[D]Romeo, take me somewhere we can be alone
[Bm]I'll be waiting, all there's left to do is run
[G]You'll be the prince and I'll be the princess
[A]It's a love story, baby, just say [D]yes`
  },
  // 6. US-UK: Ed Sheeran
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    key: "G",
    tempo: 95,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
    chords: `I found a [G]love for [Em]me
Darling just [C]dive right in, and follow my [D]lead
Well I found a [G]girl beautiful and [Em]sweet 
I never [C]knew you were the someone waiting for [D]me
 
Cause we were just kids when we [G]fell in love
Not knowing [Em]what it was
I will not [C]give you up this [G]time [D]
But darling just [G]kiss me slow, your heart is [Em]all I own
And in your [C]eyes you're holding [D]mine
 
Baby, [Em]I'm [C]dancing in the [G]dark
With [D]you between my [Em]arms
[C]Barefoot on the [G]grass
[D]Listening to our [Em]favorite song
When you [C]said you looked a [G]mess
I whispered [D]underneath my [Em]breath
But you [C]heard it, darling [G]you look [D]perfect [G]tonight`
  },
  // 7. US-UK: Charlie Puth
  {
    title: "Attention",
    artist: "Charlie Puth",
    key: "Ebm",
    tempo: 100,
    capo: 1,
    youtubeUrl: "https://www.youtube.com/watch?v=nfs8NYg7yQM",
    chords: `[Ebm]You've been runnin' round, runnin' round, runnin' round throwin' that dirt all on my name
[Db]Cause you knew that I, knew that I, knew that I'd call you up
[B]You've been going round, going round, going round every party in L.A.
[Db]Cause you knew that I, knew that I, knew that I'd be at one, oh
 
[Ebm]I know that dress is karma, perfume regret
[Db]You got me thinking 'bout when you were mine, ooh
[B]And now I'm all up on ya, what you expect?
[Db]But you're not coming home with me tonight
 
You just want [Ebm]attention, you don't want my [Db]heart
Maybe you just [B]hate the thought of me with someone [Db]new
Yeah, you just want [Ebm]attention, I knew from the [Db]start
You're just making [B]sure I'm never gettin' over [Db]you`
  },
  // 8. US-UK: Olivia Rodrigo
  {
    title: "Drivers License",
    artist: "Olivia Rodrigo",
    key: "Bb",
    tempo: 144,
    capo: 3,
    youtubeUrl: "https://www.youtube.com/watch?v=ZmDBbnmKpqQ",
    chords: `[G]I got my driver's license last week
[Em]Just like we always talked about
[C]Cause you were so excited for me
[G]To finally drive up to your house
But [Em]today I drove through the suburbs
[C]Crying 'cause you weren't around
 
[G]And you're probably with that blonde girl
[Em]Who always made me doubt
[C]She's so much older than me
[G]She's everything I'm insecure about
Yeah, [Em]today I drove through the suburbs
[C]Cause how could I ever love someone else?
 
And I [C]know we weren't perfect but I've never felt this [G]way for no one
And I [C]just can't imagine how you could be so okay now that I'm [G]gone
Guess you didn't [Em]mean what you wrote in that song about [C]me
'Cause you said forever, now I drive alone past your [G]street`
  },
  // 9. V-Pop: Vu.
  {
    title: "Bước Qua Nhau",
    artist: "Vũ.",
    key: "C",
    tempo: 75,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[C]Cuộc đời thật buồn khi cứ phải [G]nói lời tạm biệt
[Am]Khi tình yêu đang ở đỉnh [Em]cao
[F]Ta chia tay nhau nhẹ [C]nhàng
[Dm]Như chưa từng bắt [G]đầu.
 
[C]Những dòng tin nhắn chưa [G]kịp gửi
[Am]Cứ giữ mãi trong lòng [Em]vậy thôi
[F]Em đi về phía ánh [C]sáng
[Dm]Để tôi lại bóng [G]tối.
 
[C]Bước qua nhau [G]như chưa từng quen
[Am]Giấu đi nước mắt [Em]rơi trong màn đêm
[F]Anh chúc em luôn bình [C]yên
[Dm]Trên con đường [G]mới.`
  },
  // 10. V-Pop: Bích Phương
  {
    title: "Bùa Yêu",
    artist: "Bích Phương",
    key: "Dm",
    tempo: 102,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[Dm]Yêu hay không yêu không yêu hay yêu nói một [Am]lời
[Bb]Bên nhau hay thôi không bên nhau hay thôi nói một [F]lời
[Dm]Anh ơi anh xin đừng cứ mãi [Am]lặng im
[Bb]Để con tim em thêm mong chờ [C]thêm thao thức.
 
[Dm]Bùa yêu em đã giăng [Am]rồi
[Bb]Chỉ chờ anh sa [F]lưới
[Dm]Đừng cố gắng chống [Am]cự
[Bb]Vì em biết anh cũng thích [C]em.
 
[Dm]Hãy đến bên em [Am]nào
[Bb]Và ôm em thật [F]chặt
[Dm]Để tình yêu ta mãi [Am]mãi
[Bb]Không bao giờ cách [C]xa.`
  },
  // 11. US-UK: Bruno Mars
  {
    title: "Just The Way You Are",
    artist: "Bruno Mars",
    key: "F",
    tempo: 109,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=LjhCEhWiKXk",
    chords: `Oh, her [F]eyes, her eyes make the stars look like they're not shinin'
Her [Dm]hair, her hair falls perfectly without her trying
She's so [Bb]beautiful
And I tell her every [F]day
 
Yeah, I [F]know, I know when I compliment her she won't believe me
And it's [Dm]so, it's so sad to think that she don't see what I see
But every [Bb]time she asks me "Do I look okay?"
I [F]say
 
When I see your [F]face
There's not a [Dm]thing that I would change
'Cause you're a[Bb]mazing
Just the way you [F]are
 
And when you [F]smile
The whole world [Dm]stops and stares for a while
'Cause, girl, you're a[Bb]mazing
Just the way you [F]are`
  },
  // 12. US-UK: Billie Eilish
  {
    title: "bad guy",
    artist: "Billie Eilish",
    key: "Gm",
    tempo: 135,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=DyDfgMOUjCI",
    chords: `[Gm]White shirt now red, my bloody nose
[Gm]Sleepin', you're on your tippy toes
[Gm]Creepin' around like no one knows
[Gm]Think you're so criminal
 
[Gm]Bruises on both my knees for you
[Gm]Don't say thank you or please
[Gm]I do what I want when I'm wanting to
[Gm]My soul? So cynical
 
So you're a [Cm]tough guy
Like it really rough guy
Just can't get enough guy
Chest always so puffed guy
I'm that [Gm]bad type
Make your mama sad type
Make your girlfriend mad tight
Might seduce your dad type
I'm the [D7]bad guy, duh`
  },
  // 13. V-Pop: MIN
  {
    title: "Trên Tình Bạn Dưới Tình Yêu",
    artist: "MIN",
    key: "Eb",
    tempo: 98,
    capo: 1,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[D]Đôi khi ta cứ ngỡ là [Bm]tình yêu
[G]Nhưng sự thật lại không phải [A]thế
[D]Chỉ là quan tâm nhau quá [Bm]nhiều
[G]Nên hay lầm tưởng [A]thôi.
 
[D]Mình là gì của nhau [Bm]anh ơi
[G]Trên tình bạn dưới tình [A]yêu
[D]Cứ bên nhau như thế [Bm]này
[G]Đến bao giờ mới [A]rõ.
 
[D]Anh quan tâm em [Bm]những lúc buồn
[G]Em bên anh những khi anh [A]cần
[D]Nhưng chúng ta chưa một [Bm]lần
[G]Nói lời yêu [A]thương.`
  },
  // 14. V-Pop: JustaTee
  {
    title: "Thằng Điên",
    artist: "JustaTee, Phương Ly",
    key: "Bb",
    tempo: 90,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[G]Nụ cười em gọi nắng [Em]xuân về
[C]Sưởi ấm con tim anh [D]nguội lạnh
[G]Làm anh ngẩn ngơ như [Em]kẻ điên
[C]Chỉ biết ngắm nhìn em [D]thôi.
 
[G]Kẻ điên này đã [Em]yêu rồi
[C]Yêu một thiên thần bé [D]nhỏ
[G]Dù cho người đời có [Em]chê cười
[C]Anh vẫn không quan [D]tâm.
 
[G]Chỉ cần có em bên [Em]cạnh
[C]Thế giới này hóa màu [D]hồng
[G]Kẻ điên này nguyện [Em]một lòng
[C]Yêu em đến trọn [D]đời.`
  },
  // 15. US-UK: Justin Bieber
  {
    title: "Peaches",
    artist: "Justin Bieber ft. Daniel Caesar, Giveon",
    key: "C",
    tempo: 90,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=tQ0yjYUFKAE",
    chords: `[Fmaj7]I got my peaches out in Georgia (Oh, yeah, shit)
[Em7]I get my weed from California (That's that shit)
[Dm7]I took my chick up to the North, yeah (Badass bitch)
[Cmaj7]I get my light right from the source, yeah (Yeah, that's it)
 
[Fmaj7]And I see you (Oh)
[Em7]The way I breathe you in (In)
[Dm7]It's the texture of your skin
[Cmaj7]I wanna wrap my arms around you baby
[Fmaj7]Never let you go, oh
[Em7]And I say, oh, there's nothing like your touch
[Dm7]It's the way you lift me up, yeah
[Cmaj7]And I'll be right here with you 'til the end`
  },
  // 16. US-UK: The Weeknd
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    key: "Fm",
    tempo: 171,
    capo: 1,
    youtubeUrl: "https://www.youtube.com/watch?v=4NRXx6U8ABQ",
    chords: `[Fm]I've been tryna call
[Cm]I've been on my own for long enough
[Eb]Maybe you can show me how to love, may[Bb]be
 
[Fm]I'm going through withdrawals
[Cm]You don't even have to do too much
[Eb]You can turn me on with just a touch, ba[Bb]by
 
[Fm]I look around and
[Cm]Sin City's cold and empty (Oh)
[Eb]No one's around to judge me (Oh)
[Bb]I can't see clearly when you're gone
 
I said, [Fm]ooh, I'm blinded by the [Cm]lights
No, I can't sleep until I feel your [Eb]touch
I said, [Fm]ooh, I'm drowning in the [Cm]night
Oh, when I'm like this, you're the one I [Eb]trust
Hey, hey, hey`
  },
  // 17. V-Pop: Đen Vâu
  {
    title: "Mang Tiền Về Cho Mẹ",
    artist: "Đen Vâu, Nguyên Thảo",
    key: "Em",
    tempo: 92,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[Em]Mang tiền về cho mẹ
[C]Đừng mang ưu phiền về cho [D]mẹ
[Em]Đời trai lênh đênh nay đây mai [C]đó
[D]Chỉ mong mẹ ở nhà bình [Em]an.
 
[Em]Con đã lớn khôn rồi
[C]Mẹ đừng lo lắng nhiều [D]nữa
[Em]Những nhọc nhằn xưa kia
[C]Giờ đây con sẽ gánh [D]vác.
 
[Em]Mang tiền về cho mẹ
[C]Là cách con báo hiếu [D]công ơn
[Em]Dù thế giới có đổi thay
[C]Tình mẹ vẫn luôn tuyệt [D]vời.`
  },
  // 18. V-Pop: Hoàng Thùy Linh
  {
    title: "See Tình",
    artist: "Hoàng Thùy Linh",
    key: "Am",
    tempo: 120,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=...",
    chords: `[Am]Giây phút em gặp anh là em biết em see tình
[F]Tình tình tình tang tang tính tang
[C]Tình tình tình tang tang tính [G]tang.
 
[Am]Ánh mắt anh lấp lánh như ngàn vì sao
[F]Làm tim em đập loạn nhịp liên hồi
[C]Em không biết phải làm sao
[G]Để anh chú ý đến em.
 
[Am]Thôi thì đành hát lên câu ca
[F]Gửi gắm hết tâm tư vào trong đó
[C]Mong anh sẽ nghe thấy
[G]Và hiểu thấu lòng em.`
  },
  // 19. US-UK: Dua Lipa
  {
    title: "Levitating",
    artist: "Dua Lipa",
    key: "Bm",
    tempo: 103,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=TUVcZfQe-Kw",
    chords: `[Bm]If you wanna run away with me, I know a galaxy
[F#m]And I can take you for a ride
[Em]I had a premonition that we fell into a rhythm
[Bm]Where the music don't stop for life
 
[Bm]Glitter in the sky, glitter in my eyes
[F#m]Shining just the way I like
[Em]If you're feeling like you need a little bit of company
[Bm]You met me at the perfect time
 
You want [Bm]me, I want you, baby
[F#m]My sugarboo, I'm levitating
[Em]The Milky Way, we're renegading
[Bm]Yeah, yeah, yeah, yeah, yeah
 
[Bm]I got you, moonlight, you're my starlight
[F#m]I need you all night, come on, dance with me
[Em]I'm levitating
[Bm]You, moonlight, you're my starlight
[F#m]I need you all night, come on, dance with me
[Em]I'm levitating`
  },
  // 20. US-UK: Harry Styles
  {
    title: "As It Was",
    artist: "Harry Styles",
    key: "A",
    tempo: 174,
    capo: 0,
    youtubeUrl: "https://www.youtube.com/watch?v=H5v3kku4y6Q",
    chords: `[D]Holdin' me back
[Bm]Gravity's holdin' me back
[E]I want you to hold out the palm of your hand
[A]Why don't we leave it at that?
 
[D]Nothin' to say
[Bm]When everything gets in the way
[E]Seems you cannot be replaced
[A]And I'm the one who will stay, oh-oh-oh
 
[D]In this world, it's just us
[Bm]You know it's not the same as it was
[E]In this world, it's just us
[A]You know it's not the same as it was
[D]As it was, as it was
[Bm]You know it's not the same`
  }
];

async function seed() {
  console.log("Starting seed process...");

  // Find the admin user
  const adminUser = await prisma.user.findFirst({
    where: {
      email: {
        contains: 'admin123',
      },
    },
  });

  if (!adminUser) {
    console.error("Admin user not found. Please create the admin123 user first.");
    return;
  }

  console.log("Found admin user:", adminUser.email, adminUser.id);

  let successCount = 0;

  for (const song of songsData) {
    try {
      const randomViews = Math.floor(Math.random() * 5000) + 100;

      await prisma.song.create({
        data: {
          title: song.title,
          artist: song.artist,
          key: song.key,
          tempo: song.tempo,
          capo: song.capo,
          youtubeUrl: song.youtubeUrl,
          chords: song.chords,
          visibility: "PUBLIC",
          status: "APPROVED",
          views: randomViews,
          ownerId: adminUser.id,
        }
      });
      console.log(`Created song: ${song.title}`);
      successCount++;
    } catch (e) {
      console.error(`Failed to create song ${song.title}:`, e.message);
    }
  }

  console.log(`Seed completed. Successfully added ${successCount} songs.`);
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
