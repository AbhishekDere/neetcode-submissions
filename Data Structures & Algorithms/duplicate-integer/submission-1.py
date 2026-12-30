class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        result = set()
        for eachNum in nums:
            if eachNum in result:
                return True
            result.add(eachNum)
        return False;

        