



  const question = [
    {code : "c1" , question : "quelle est la premiere competonce?" , answer : "answer1"},
    {code : "c2" , question : "quelle est la deuxieme competonce?" , answer : "answer2"},
    {code : "c3" , question : "quelle est la troiem competonce?" , answer : "answer3"},
    {code : "c4" , question : "quelle est la quatrime competonce?" , answer : "answer4"},
    {code : "c5" , question : "quelle est la cinqieme competonce" , answer : "answer5"},
    {code : "c6" , question : "quelle est la sixieme competonce?" , answer : "answer6"},
    {code : "c7" , question : "quelle est la septieme competonce ?" , answer : "answer7"},
    {code : "c8" , auestion : "quelle est la huteime competpnce?" , answer : "answer8"},


  ];

  let responses = [];

  for (let i = 0; i < questions.length; i++) {
    let responses = prompt (`${questions[i].question}`);
    responses.push(response.tolowercase());

  }

  for (let i = 0; i < responses.length; i++) {
    if (responses[i] === questions[i].code.tolowercase()){
      console.log(`votre rèponse "${response[i]}"est correcte .`);
    } else {
      console.log(`votre reponse ${responses[i]}" est incorrecte.`);
    }
  }
