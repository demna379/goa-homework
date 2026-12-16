# codewars

def reject(seq, predicate): 
    idk = list(filter(predicate, seq))
    
    result = []
    
    for i in seq:
        if i in idk:
            continue
        else:
            result.append(i)
    return result

def count(s):
    return {i:s.count(i) for i in s}

def sort_my_string(s):
    even = ''
    odd = ''
    
    for i in range(len(s)):
        if i % 2 == 0:
            even += s[i]
        else:
            odd += s[i]
    
    return even + ' ' + odd

def vowel_indices(word):
    vowels = 'aeiouy'
    res = []
    
    for i in range(len(word)):
        if word[i].lower() in vowels:
            res.append(i+1)
    return res