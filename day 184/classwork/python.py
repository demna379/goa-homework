# codewars

def remove_parentheses(st):
    result = ''
    count = 0
    for i in st:
        if i == '(':
            count += 1
        if i == ')':
            count -= 1
        if i != '(' and i != ')' and count == 0:
            result += i
    return result

def repeats(arr):
    result = 0
    for i in arr:
        if arr.count(i) == 2:
            continue
        else:
            result+=i
    return result

def add_binary(a,b):
    return str(bin(a+b))[2:]