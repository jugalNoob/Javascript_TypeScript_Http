
Objects cannot safely do this, but Map is designed for it.

Memory View
Map
│
├── 12345
│     └── {
│          name:'jugal',
│          email:'email@gmail.com'
│         }
│
└── get(12345)
      ↓
      object

For interviews, remember the 5 most-used Map methods:

map.set(key, value)
map.get(key)
map.has(key)
map.delete(key)
map.clear()

And iteration:

map.keys()
map.values()
map.entries()
for...of