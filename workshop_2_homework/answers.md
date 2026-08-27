Getting input from the user

1. What does prompt() do in JavaScript? What data type does it return?
     მომხმარებელს ეკითხება ინფორმაციას დაიღებულ პასუხს ტექსტის სახით აბრუნებს
    
2. If the user types 42 into prompt(), is the result the number 42 or the string "42"? Why?
     შედეგი იქნება სტრინგი რადგან promt() შეყვანილ ინფორმაციას ტექსტის სახით აბრუნებს

3. Why would we use Number() or parseInt() / parseFloat() after getting input from prompt()?
     რადგან შევძლოთ სტრინგის რიცხვად გადაქცევა და მასზე მათემატიკური ოპერაციაების ჩატარება

4. What does typeof tell you? Give an example of when it could be useful for debugging
     typeof გვაჩვენებს რა ტიპის მონაცემია კონკრეტული მნიშვნელობა,მაგალითად თუ გვგონია რო  age რიცხვია შეგვიძლია დაცწეროთ typeof და შევამოწმოთ



Working with strings


5. What do the string methods .toUpperCase(), .toLowerCase(), and .trim() do? Give a short example of one of them.
      .toUpperCase() ტექსტს დიდ ასოებად აქცევს (მაგ:"hello".toUpperCase - "HELLO")
      .toLowerCase()ტექსტს პატარა ასოებად აქცევს  (მაგ: "AGE".toLowerCose - "age")
      .trim() ტექსტის გარშემო ზედმეტ სივრცეებს შლის (მაგ: " name " .rtim - "name")

6. What do the escape sequences \n and \t mean inside a string?
       \n - ახალ ხაზზე გადაყავს ტექსტი
       \t - დაშორება ტექსტს შორის ?

7. What is the difference between a string and a number in JavaScript? Why is "10" + 5 different from 10 + 5?
       string არის ტექსტი number რიცხვი 
       "10"+ 5 არის 105 რადგან პირველი ტექსტია და + აერთიანებს ტექსტებს
       10+5 არის 15 ჩვეულებრივად

Booleans and comparisons

8. A comparison like age >= 18 produces a value. What data type is that value?
     შედეგი იქნება boolean ტიპის მონაცემი

9. What are the two possible values of the Boolean data type?
      true და false

10. What is the difference between == and ===?
      == არამკაცრი ტოლობაა ადარებს მხოლოდ მნიშნელობებს და არ აქცევს ყურადღებას ტიპებს

      === მკაცრი ტოლობაა რომელიც როგორც მნიშვნელობას ისე მონაცემთა ტიპებს ადარებს

11. Why is === generally preferred over == in JavaScript?
      თავიდან გვაცილებს ტიპეის გარდაქმნით გამოწვეულ მოულოდნელ შეცდომებს

12. What is the difference between != and !==?
       != არამკაცრი უტოლობაა ამოწმებს მხოლოდ მნიშვნელობის უთანასწორობას
       !== მკაცრი უტოლობა რომელიც ამოწმებს უთანასწორობას როგორც მნიშვნელობით ასევე ტიპით


Logical operators

13. What do the logical operators &&, ||, and ! mean?
       && - და
       || - ან
       ! - უარყოფა
 
14. What is the result of true && false? What about true || false?
       true && false - აბრუნებს false 
       true || false - აბრუნებს true 
      

15. What does !true produce?
        false რადგან ! მნიშვნელობას საპირისპიროდ აბრუნებს

16. Give one real-life example where you could use && and one where you could use ||.
        && - საიტზე შესვლა - ელფოსტა სწორია && პაროლი სწორია
        || - ფასდაკლების მიღება - ხარ სტუდენტი || ხარ პენსიონერი


Numbers and constants

17. Why can 0.1 + 0.2 === 0.3 produce false in JavaScript?
        კომპიუტერები ათწილად რიცხვებს ინახავენ ორობით სისტემაში სადაც 0.1 და 0.2 ზუსტად ვერ გამოისახება 

18. What is Math.round() useful for?
        რიცხვის დამრგვალებისთის

19. What is the difference between const and let?
        const-ით შექმნილი ცვლადი არის მუდმივი ხოლო let-ით შექმნილი ცვლადის შეცვლა შგვიძლია 

20. Some programmers write names like MAX_SCORE in ALL_CAPS. What does this naming convention usually communicate to other programmers?
       მიუთითებს რომ ცვლადი არის მუდმივი
         
