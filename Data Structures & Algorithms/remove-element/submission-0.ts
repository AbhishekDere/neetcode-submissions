class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let count:number = 0;

        for(let k:number = 0; k<nums.length;k++){
            if(nums[k]!==val){
                nums[count] = nums[k];
                count++;
            }
        }
        return count;
    }
}
