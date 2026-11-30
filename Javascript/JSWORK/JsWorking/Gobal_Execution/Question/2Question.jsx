🟡 WEB APIs & ASYNC SOURCES

16. What are Web APIs?

→ Browser-provided APIs for async tasks.

17. Is setTimeout part of JavaScript?

→ No, it’s a Web API.

18. Where does setTimeout run?

→ Timer runs in Web API; callback runs in stack.

19. Is fetch Web API or JS?

→ fetch = Web API; Promise handling = JS engine.

20. Where are Promises created?

→ In the JS engine (Heap).

21. Does console.log run in Web APIs?
→ No, it runs on the Call Stack.

22. Async tasks handled by Web APIs?
→ Timers, network, DOM events.

23. What happens when setTimeout is called?
→ Timer registered, function exits immediately.

24. What happens when fetch() is called?
→ Network handled by Web API, Promise returned.

25. What happens when a timer expires?
→ Callback moves to Macrotask Queue.

26. Does setTimeout(0) run immediately?
→ No, it runs after current execution & microtasks.

27. Why is timing not guaranteed?
→ Stack & microtask queue may be busy.

28. Timer expires but stack busy?
→ Callback waits in queue.

29. What is callback registration?
→ Storing callback for later execution.

30. Browser Web APIs vs Node libuv?
→ Browser uses Web APIs; Node uses libuv.