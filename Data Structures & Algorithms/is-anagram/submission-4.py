class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        map = defaultdict(int)
        for ch in s:
            map[ch] += 1
        for ch in t:
            map[ch] -= 1
            if map[ch] < 0:
                return False
        return all(freq == 0 for freq in map.values())