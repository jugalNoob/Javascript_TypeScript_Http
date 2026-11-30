                 function
                    ↓
              test(main)
              /        \
             /          \
        receives       returns
        function       function
           ↓              ↓
          main           fir
                           ↓
                         fir(5)
                           ↓
                         main(5)


For example, you've 
already used HOFs before:

data.map(e => e * 2)

map() is a HOF because it receives a function:

e => e * 2

Similarly:

data.filter(e => e > 10)

filter() is a HOF.